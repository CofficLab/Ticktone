import KernelCore
import ProviderContentView
import ProviderDocsView
import ProviderMobileTabBar
import ProviderToolbar
import SwiftUI

/// 节拍器插件 —— 采样级精准的练习节拍器。
///
/// 插件在 `onBoot` 阶段把主视图注入 `ContentViewProviding` 的内容区；
/// 宿主（Metronome 专用 App）以 `.required` 策略装配本插件。
@MainActor
public final class MetronomePlugin: SuperPlugin {
    public nonisolated static let pluginID = "com.coffic.metronome.plugin.metronome"

    public let id: String
    public let order = 890
    public let metadata: PluginMetadata

    /// 插件级唯一的会话状态，主视图直接引用它。
    private let sharedViewModel: MetronomeViewModel

    #if os(iOS)
    /// 移动端会话。与桌面共享同一个 `sharedViewModel`，避免两套节拍状态。
    private lazy var mobileFeature = MetronomeMobileFeature(viewModel: sharedViewModel)
    #endif

    public var name: String { MetronomeLocalization.string("Metronome") }

    /// - Parameters:
    ///   - policy: 启用策略由宿主决定。
    ///   - viewModel: 外部注入的会话状态；不传时插件自行创建。
    public init(
        policy: PluginEnablePolicy = .disabledByDefault,
        viewModel: MetronomeViewModel? = nil
    ) {
        id = Self.pluginID
        sharedViewModel = viewModel ?? MetronomeViewModel()
        metadata = PluginMetadata(
            id: Self.pluginID,
            name: MetronomeLocalization.string("Metronome"),
            description: "A precise metronome with subdivisions, accents and presets.",
            category: .feature,
            stage: .preview,
            policy: policy
        )
    }

    // MARK: - Lifecycle

    public func onRegister(kernel: KernelCoreContainer) throws {
        if let docs = kernel.resolveProvider((any DocsViewProviding).self) {
            docs.addAbout(DocsEntry(id: id, name: name) { MetronomeAboutView() })
            docs.addManual(DocsEntry(id: id, name: name) { MetronomeManualView() })
        }
    }

    public func onBoot(kernel: KernelCoreContainer) throws {
        kernel.resolveProvider((any ContentViewProviding).self)?
            .setContentView(AnyView(MetronomeMainView(viewModel: sharedViewModel)))

        // iOS 宿主注册了移动标签注册表时，插件自行贡献整页 UI；
        // macOS 宿主没有该注册表，这里自动变成 no-op。
        try contributeMobileTab(to: kernel)
    }

    public func onEnable(kernel: KernelCoreContainer) async throws {
        try contributeMobileTab(to: kernel)
    }

    /// 把移动端整页贡献到宿主底部标签栏。
    ///
    /// 页面内部自带 `NavigationStack`，导航栏贡献由页面自己挂载；
    /// 这里只把页面和宿主注入的导航栏能力接通。
    private func contributeMobileTab(to kernel: KernelCoreContainer) throws {
        #if os(iOS)
        guard let tabs = kernel.resolveProvider((any MobileTabBarProviding).self) else { return }
        let ownerID = id
        try kernel.trackContribution {
            tabs.removeItems(ownedBy: ownerID)
        }
        let feature = mobileFeature
        let navigationBar = kernel.resolveProvider((any IOSNavigationBarProviding).self)
        tabs.addItems([
            MobileTabBarItem(
                id: "\(id).mobile",
                title: name,
                systemImage: "metronome",
                order: order,
                ownerPluginID: id
            ) {
                AnyView(
                    MetronomeMobilePage(
                        feature: feature,
                        navigationBar: navigationBar
                    )
                )
            },
        ])
        #endif
    }

    public func onShutdown(kernel: KernelCoreContainer) throws {
        sharedViewModel.stop()
        kernel.resolveProvider((any ContentViewProviding).self)?.setContentView(nil)
        #if os(iOS)
        kernel.resolveProvider((any MobileTabBarProviding).self)?.removeItems(ownedBy: id)
        #endif
    }

    public func onUnregister(kernel: KernelCoreContainer) throws {
        kernel.resolveProvider((any DocsViewProviding).self)?.removeEntries(id: id)
    }
}
