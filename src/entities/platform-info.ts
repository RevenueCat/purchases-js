/**
 * PlatformInfo is an interface that represents the information about the platform.
 * Used by RevenueCat Hybrid SDKs to provide information about the platform.
 * @public
 * @experimental
 */
export interface PlatformInfo {
  /**
   * The flavor of the SDK.
   */
  readonly flavor: string;
  /**
   * The version of the hybrid SDK.
   */
  readonly version: string;
  /**
   * Headers sent with every request to RevenueCat, like the versions of the host framework.
   * Names must be HTTP tokens and values can only contain visible ASCII characters, spaces and tabs.
   * Headers that the SDK sets take precedence regardless of case. Invalid headers, and headers whose name appears
   * more than once regardless of case, are ignored.
   * @internal
   */
  readonly additionalHeaders?: Record<string, string>;
}
