// From https://github.com/Anti-Raid/templating-types/blob/master/discord-luau-corrections/apiTypes.luau
export type Snowflake = string;

// https://discord.com/developers/docs/resources/user#user-object-premium-types
export type PremiumTypes = number;

// https://discord.com/developers/docs/reference#locales
export type LanguageLocales =
    | "id"
    | "da"
    | "de"
    | "en-GB"
    | "en-US"
    | "es-ES"
    | "fr"
    | "hr"
    | "it"
    | "lt"
    | "nl"
    | "no"
    | "pl"
    | "pt-BR"
    | "ro"
    | "fi"
    | "sv-SE"
    | "vi"
    | "tr"
    | "cs"
    | "el"
    | "bg"
    | "ru"
    | "uk"
    | "hi"
    | "th"
    | "zn-CH"
    | "ja"
    | "ko";

// https://discord.com/developers/docs/topics/teams#data-models-membership-state-enum
export type MembershipState = number;

// https://discord.com/developers/docs/topics/teams#data-models-membership-state-enum
export type TeamMemberRole = "Owner" | "Admin" | "Developer" | "Read-only";

// https://discord.com/developers/docs/resources/guild#guild-object-verification-level
export type VerificationLevel = number;

// https://discord.com/developers/docs/resources/guild#guild-object-default-message-notification-level
export type DefaultMessageNotification = number;

// https://discord.com/developers/docs/resources/guild#guild-object-explicit-content-filter-level
export type ExplicitContentFilterLevel = number;

// https://discord.com/developers/docs/resources/guild#guild-object-explicit-content-filter-level
export type MFALevel = number;

// https://discord.com/developers/docs/resources/guild#guild-object-guild-nsfw-level
export type GuildNSFWLevel = number;

// https://discord.com/developers/docs/resources/guild#guild-object-premium-tier
export type PremiumTier = number;

// https://discord.com/developers/docs/resources/guild#guild-object-system-channel-flags
export type SystemChannelFlags = number;

// https://discord.com/developers/docs/resources/guild#guild-object-guild-features
export type GuildFeature =
    | "ANIMATED_BANNER"
    | "ANIMATED_ICON"
    | "APPLICATION_COMMAND_PERMISSIONS_V2"
    | "AUTO_MODERATION"
    | "BANNER"
    | "COMMUNITY"
    | "CREATOR_MONETIZABLE_PROVISIONAL"
    | "CREATOR_STORE_PAGE"
    | "DEVELOPER_SUPPORT_SERVER"
    | "DISCOVERABLE"
    | "FEATURABLE"
    | "INVITES_DISABLED"
    | "INVITE_SPLASH"
    | "MEMBER_VERIFICATION_GATE_ENABLED"
    | "MORE_STICKERS"
    | "NEWS"
    | "PARTNERED"
    | "PREVIEW_ENABLED"
    | "RAID_ALERTS_DISABLED"
    | "ROLE_ICONS"
    | "ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE"
    | "ROLE_SUBSCRIPTIONS_ENABLED"
    | "TICKETED_EVENTS_ENABLED"
    | "VANITY_URL"
    | "VERIFIED"
    | "VIP_REGIONS"
    | "WELCOME_SCREEN_ENABLED";

// https://discord.com/developers/docs/resources/guild#guild-object-mutable-guild-features
export type MutableGuildFeatures = "COMMUNITY" | "DISCOVERABLE" | "INVITES_DISABLED" | "RAID_ALERTS_DISABLED";

// https://discord.com/developers/docs/resources/sticker#sticker-object-sticker-types
export type StickerType = number;

// https://discord.com/developers/docs/resources/sticker#sticker-object-sticker-format-types
export type StickerFormatType = number;

// https://discord.com/developers/docs/topics/oauth2#shared-resources-oauth2-scopes
export type OAuth2Scopes =
    | "activities.read"
    | "activities.write"
    | "applications.builds.read"
    | "applications.builds.upload"
    | "applications.commands"
    | "applications.commands.update"
    | "applications.commands.permissions.update"
    | "applications.entitlements"
    | "applications.store.update"
    | "bot"
    | "connections"
    | "dm_channels.read"
    | "email"
    | "gdm.join"
    | "guilds"
    | "guilds.join"
    | "guilds.members.read"
    | "identify"
    | "messages.read"
    | "relationships.read"
    | "role_connections.write"
    | "rpc"
    | "rpc.activities.write"
    | "rpc.notifications.read"
    | "rpc.voice.read"
    | "rpc.voice.write"
    | "voice"
    | "webhook.incoming";

// https://discord.com/developers/docs/resources/guild#integration-object
export type IntegrationType = number; // "twitch" | "youtube" | "discord" | "guild_subscriptions"

// https://discord.com/developers/docs/resources/application#application-object-application-integration-types
export type ApplicationIntegrationType = number;

// https://discord.com/developers/docs/interactions/application-commands#application-command-permissions-object-application-command-permission-type
export type ApplicationCommandPermissionType = number;

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-event-types
export type AutomoderationRuleEventType = number;

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-trigger-types
export type AutomoderationRuleTriggerType = number;

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-keyword-preset-types
export type AutomoderationRuleKeywordPresetType = number;

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-action-object-action-types
export type AutomoderationActionType = number;

// https://discord.com/developers/docs/resources/channel#channel-object-channel-types
export type ChannelType = number;

// https://discord.com/developers/docs/resources/channel#channel-object-video-quality-modes
export type VideoQualityMode = number;

// https://discord.com/developers/docs/resources/channel#channel-object-channel-flags
export type ChannelFlags = number;

// https://discord.com/developers/docs/resources/channel#channel-object-sort-order-types
export type SortOrderType = number;

// https://discord.com/developers/docs/resources/channel#channel-object-forum-layout-types
export type ForumLayoutType = number;

// https://discord.com/developers/docs/resources/channel#overwrite-object
export type OverwriteObjectType = number;

// https://discord.com/developers/docs/monetization/entitlements#entitlement-object-entitlement-types
export type EntitlementType = number;

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-types
export type ActivityType = number;

// https://discord.com/developers/docs/resources/stage-instance#stage-instance-object-privacy-level
export type PrivacyLevel = number;

// https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-status
export type GuildScheduledEventStatus = number;

// https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-entity-types
export type GuildScheduledEventEntityType = number;

// https://discord.com/developers/docs/resources/guild#integration-object-integration-expire-behaviors
export type IntegrationExpireBehaviours = number;

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-type
export type InteractionType = number;

// https://discord.com/developers/docs/resources/message#embed-object-embed-types
export type EmbedType = "Rich" | "Image" | "Video" | "GIFV" | "Article" | "Link" | "PollResult";

// https://discord.com/developers/docs/resources/channel#message-object-message-types
export type MessageType = number;

// https://discord.com/developers/docs/resources/channel#message-object-message-activity-types
export type MessageActivityType = number;

// https://discord.com/developers/docs/interactions/message-components#button-object-button-styles
export type ButtonStyle = number;

// https://discord.com/developers/docs/interactions/message-components#text-input-object-text-input-styles
export type TextInputStyles = number;

// https://discord.com/developers/docs/resources/poll#layout-type
export type PollLayoutType = number;

// https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-option-type
export type ApplicationCommandOptionType = number;

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-context-types
export type InteractionContextType = number;

// https://discord.com/developers/docs/resources/invite#invite-object-invite-types
export type InviteTypes = number;

// https://discord.com/developers/docs/resources/invite#invite-object-invite-target-types
export type InviteTargetTypes = number;

// https://discord.com/developers/docs/resources/channel#get-reactions-reaction-types
export type ReactionType = number;

// https://discord.com/developers/docs/resources/application-role-connection-metadata#application-role-connection-metadata-object-application-role-connection-metadata-type
export type ApplicationRoleConnectionMetadataType = number;

// https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-types
export type ApplicationCommandType = number;

// https://discord.com/developers/docs/resources/audit-log#audit-log-entry-object-audit-log-events
export type AuditLogEventType = number;

// https://discord.com/developers/docs/resources/webhook#webhook-object-webhook-types
export type WebhookType = number;

// https://discord.com/developers/docs/resources/guild#guild-onboarding-object-onboarding-mode
export type OnboardingMode = number;

// https://discord.com/developers/docs/resources/guild#guild-onboarding-object-prompt-types
export type PromptTypes = number;

// https://discord.com/developers/docs/resources/user#connection-object-services
export type ConnectionObjectServices =
    | "battlenet"
    | "bungie"
    | "domain"
    | "ebay"
    | "epicgames"
    | "facebook"
    | "github"
    | "instagram"
    | "leagueoflegends"
    | "paypal"
    | "playstation"
    | "reddit"
    | "riotgames"
    | "spotify"
    | "skype"
    | "stream"
    | "tiktok"
    | "twitch"
    | "twitter"
    | "xbox"
    | "youtube";

// https://discord.com/developers/docs/resources/channel#allowed-mentions-object-allowed-mention-types
export type AllowedMentionTypes = "roles" | "users" | "everyone";

// https://discord.com/developers/docs/resources/user#connection-object-visibility-types
export type ConnectionVisibilityTypes = number;

// https://discord.com/developers/docs/resources/channel#message-reference-types
export type MessageReferenceType = number;

// https://discord.com/developers/docs/resources/guild#guild-member-object-guild-member-flags
export type GuildMemberFlags = number;

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-interaction-callback-type
export type InteractionCallbackType = number;

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-timestamps
export type ActivityTimestampObject = {
    /** Unix time (in milliseconds) of when the activity started */
    start: number;
    /** Unix time (in milliseconds) of when the activity ends */
    end: number;
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-emoji
export type ActivityEmojiObject = {
    /** Name of the emoji */
    name: string;
    /** ID of the emoji */
    id: Snowflake;
    /** Whether the emoji is animated */
    animated?: boolean;
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-party
export type ActivityPartyObject = {
    /** ID of the party */
    id: string;
    /** Used to show the party's current and maximum size, array of two integers (current_size, max_size) */
    size: [number, number];
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-assets
export type ActivityAssetsObject = {
    /** https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-asset-image */
    large_image: string;
    /** Text displayed when hovering over the large image of the activity */
    large_text: string;
    /** https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-asset-image */
    small_image: string;
    /** Text displayed when hovering over the small image of the activity */
    small_text: string;
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-secrets
export type ActivitySecretsObject = {
    /** Secret for joining a party */
    join?: string;
    /** Secret for spectating a game */
    spectate?: string;
    /** Secret for a specific instanced match */
    match?: string;
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object-activity-buttons
export type ActivityButtonsObject = {
    /** Text shown on the button (1-32 characters) */
    label: string;
    /** URL opened when clicking the button (1-512 characters) */
    url: string;
};

// https://discord.com/developers/docs/topics/gateway-events#activity-object
export type ActivityObject = {
    /** Activity's name */
    name: string;
    /** Activity's type */
    type: number;
    /** Stream URL, is validated when type is 1 */
    url?: string;
    /** Unix timestamp (in milliseconds) of when the activity was added to the user's session */
    created_at: number;
    /** Unix timestamps for start and/or end of the game */
    timestamps: ActivityTimestampObject;
    /** Application ID for the game */
    application_id: Snowflake;
    /** What the player is currently doing */
    details?: string;
    /** User's current party status, or text used for a custom status */
    state?: string;
    /** Emoji used for a custom status */
    emoji?: ActivityEmojiObject;
    /** Information for the current party of the player */
    party?: ActivityPartyObject;
    /** Images for the presence and their hover texts */
    assets?: ActivityAssetsObject;
    /** Secrets for Rich Presence joining and spectating */
    secrets?: ActivitySecretsObject;
    /** Whether or not the activity is an instanced game session */
    instance?: boolean;
    /** Activity flags ORd together, describes what the payload includes */
    flags?: number;
    /** Custom buttons shown in the Rich Presence (max 2) */
    buttons?: ActivityButtonsObject[];
};

// https://discord.com/developers/docs/topics/gateway-events#update-presence
export type PresenceObject = {
    /** Unix time (in milliseconds) of when the client went idle, or null if the client is not idle */
    since: number;
    /** User's activities */
    activities: ActivityObject[];
    /** User's new status */
    status: string;
    /** Whether or not the client is afk */
    afk: boolean;
};

// https://discord.com/developers/docs/topics/gateway-events#identify-identify-connection-properties
export type IdentifyPropertiesObject = {
    os: string;
    browser: string;
    device: string;
};

// https://discord.com/developers/docs/resources/user#avatar-decoration-data-object
export type AvatarDecorationDataObject = {
    /** the avatar decoration hash */
    asset: string;
    /** id of the avatar decoration's SKU */
    sku_id: Snowflake;
};

// https://discord.com/developers/docs/resources/user#user-object
export type UserObject = {
    /** the user's id */
    id: Snowflake;
    /** the user's username, not unique across the platform */
    username: string;
    /** the user's Discord-tag */
    discriminator: string;
    /** the user's display name, if it is set. For bots, this is the application name */
    global_name: string;
    /** the user's avatar hash */
    avatar: string;
    /** whether the user belongs to an OAuth2 application */
    bot?: boolean;
    /** whether the user is an Official Discord System user (part of the urgent message system) */
    system?: boolean;
    /** whether the user has two factor enabled on their account */
    mfa_enabled?: boolean;
    /** the user's banner hash */
    banner?: string;
    /** the user's banner color encoded as an integer representation of hexadecimal color code */
    accent_color?: number;
    /** the user's chosen language option */
    locale?: LanguageLocales;
    /** whether the email on this account has been verified */
    verified?: boolean;
    /** the user's email */
    email?: string;
    /** the flags on a user's account */
    flags?: number;
    /** the type of Nitro subscription on a user's account */
    premium_type?: PremiumTypes;
    /** the public flags on a user's account */
    public_flags?: number;
    /** data for the user's avatar decoration */
    avatar_decoration_data?: AvatarDecorationDataObject;
};

// https://discord.com/developers/docs/resources/guild#unavailable-guild-object
export type UnavailableGuildObject = {
    /** guild id */
    id: Snowflake;
    /** true, the guild is unavailable */
    unavailable: boolean;
};

// https://discord.com/developers/docs/topics/teams#data-models-team-member-object
export type TeamMemberObject = {
    /** User's membership state on the team */
    membership_state: MembershipState;
    /** ID of the parent team of which they are a member */
    team_id: Snowflake;
    /** Avatar, discriminator, ID, and username of the user */
    user: UserObject;
    /** Role of the team member */
    role: TeamMemberRole;
};

// https://discord.com/developers/docs/topics/teams#data-models-team-object
export type TeamObject = {
    /** Hash of the image of the team's icon */
    icon: string;
    /** Unique ID of the team */
    id: Snowflake;
    /** Members of the team */
    members: TeamMemberObject[];
    /** Name of the team */
    name: string;
    /** User ID of the current team owner */
    owner_user_id: Snowflake;
};

// https://discord.com/developers/docs/topics/permissions#role-object-role-tags-structure
export type GuildRoleTagObject = {
    /** the id of the bot this role belongs to */
    bot_id?: Snowflake;
    /** the id of the integration this role belongs to */
    integration_id?: Snowflake;
    /** whether this is the guild's Booster role */
    premium_subscriber?: null;
    /** the id of this role's subscription sku and listing */
    subscription_listing_id?: Snowflake;
    /** whether this role is available for purchase */
    available_for_purchase?: null;
    /** whether this role is a guild's linked role */
    guild_connections?: null;
};

// https://discord.com/developers/docs/topics/permissions#role-object
export type GuildRoleObject = {
    /** role id */
    id: Snowflake;
    /** role name */
    name: string;
    /** integer representation of hexadecimal color code */
    color: number;
    /** if this role is pinned in the user listing */
    hoist: boolean;
    /** role icon hash */
    icon?: string;
    /** role unicode emoji */
    unicode_emoji?: string;
    /** position of this role (roles with the same position are sorted by id) */
    position: number;
    /** permission bit set */
    permissions: string;
    /** whether this role is managed by an integration */
    managed: boolean;
    /** whether this role is mentionable */
    mentionable: boolean;
    /** the tags this role has */
    tags?: GuildRoleTagObject;
    /** role flags combined as a bitfield */
    flags: number;
};

// https://discord.com/developers/docs/resources/emoji#emoji-object
export type EmojiObject = {
    /** emoji id */
    id?: Snowflake;
    /** emoji name */
    name: string;
    /** roles allowed to use this emoji */
    roles?: Snowflake[];
    /** user that created this emoji */
    user?: UserObject;
    /** whether this emoji must be wrapped in colons */
    require_colons?: boolean;
    /** whether this emoji is managed */
    managed?: boolean;
    /** whether this emoji is animated */
    animated?: boolean;
    /** whether this emoji can be used, may be false due to loss of Server Boosts */
    available?: boolean;
};

// https://discord.com/developers/docs/resources/guild#welcome-screen-object-welcome-screen-channel-structure
export type WelcomeScreenChannelObject = {
    /** the channel's id */
    channel_id?: Snowflake;
    /** the description shown for the channel */
    description?: string;
    /** the emoji id, if the emoji is custom */
    emoji_id?: Snowflake;
    /** the emoji name if custom, the unicode character if standard, or null if no emoji is set */
    emoji_name?: string;
};

// https://discord.com/developers/docs/resources/guild#welcome-screen-object
export type WelcomeScreenObject = {
    /** the server description shown in the welcome screen */
    description: string;
    /** the channels shown in the welcome screen, up to 5 */
    welcome_channels: WelcomeScreenChannelObject[];
};

// https://discord.com/developers/docs/resources/sticker#sticker-object
export type StickerObject = {
    /** id of the sticker */
    id: Snowflake;
    /** for standard stickers, id of the pack the sticker is from */
    pack_id: Snowflake;
    /** name of the sticker */
    name: string;
    /** description of the sticker */
    description?: string;
    /** autocomplete/suggestion tags for the sticker (max 200 characters) */
    tags: string;
    /** Deprecated previously the sticker asset hash, now an empty string */
    asset?: string;
    /** type of sticker */
    type: StickerType;
    /** type of sticker format */
    format_type: StickerFormatType;
    /** whether this guild sticker can be used, may be false due to loss of Server Boosts */
    available?: boolean;
    /** id of the guild that owns this sticker */
    guild_id?: Snowflake;
    /** the user that uploaded the guild sticker */
    user?: UserObject;
    /** the standard sticker's sort order within its pack */
    sort_value?: number;
};

// https://discord.com/developers/docs/resources/guild#guild-object
export type GuildObject = {
    /** guild id */
    id?: Snowflake;
    /** guild name (2-100 characters, excluding trailing and leading whitespace) */
    name?: string;
    /** icon hash */
    icon?: string;
    /** icon hash, returned when in the template object */
    icon_hash?: string;
    /** splash hash */
    splash?: string;
    /** discovery splash hash; only present for guilds with the "DISCOVERABLE" feature */
    discovery_splash?: string;
    /** true if the user is the owner of the guild */
    owner?: boolean;
    /** id of owner */
    owner_id?: Snowflake;
    /** total permissions for the user in the guild (excludes overwrites and implicit permissions) */
    permissions?: string;
    /** voice region id for the guild (deprecated) */
    region?: string;
    /** id of afk channel */
    afk_channel_id?: Snowflake;
    /** afk timeout in seconds */
    afk_timeout?: number;
    /** true if the server widget is enabled */
    widget_enabled?: boolean;
    /** the channel id that the widget will generate an invite to, or null if set to no invite */
    widget_channel_id?: Snowflake;
    /** verification level required for the guild */
    verification_level?: VerificationLevel;
    /** default message notifications level */
    default_message_notifications?: DefaultMessageNotification;
    /** explicit content filter level */
    explicit_content_filter?: ExplicitContentFilterLevel;
    /** roles in the guild */
    roles?: GuildRoleObject[];
    /** custom guild emojis */
    emojis?: EmojiObject[];
    /** enabled guild features */
    features?: GuildFeature[];
    /** required MFA level for the guild */
    mfa_level?: MFALevel;
    /** application id of the guild creator if it is bot-created */
    application_id?: Snowflake;
    /** the id of the channel where guild notices such as welcome messages and boost events are posted */
    system_channel_id?: Snowflake;
    /** system channel flags */
    system_channel_flags?: SystemChannelFlags;
    /** the id of the channel where Community guilds can display rules and/or guidelines */
    rules_channel_id?: Snowflake;
    /** the maximum number of presences for the guild (null is always returned, apart from the largest of guilds) */
    max_presences?: number;
    /** the maximum number of members for the guild */
    max_members?: number;
    /** the vanity url code for the guild */
    vanity_url_code?: string;
    /** the description of a guild */
    description?: string;
    /** banner hash */
    banner?: string;
    /** premium tier (Server Boost level) */
    premium_tier?: PremiumTier;
    /** the number of boosts this guild currently has */
    premium_subscription_count?: number;
    /** the preferred locale of a Community guild; used in server discovery and notices from Discord, and sent in interactions; defaults to "en-US" */
    preferred_locale?: LanguageLocales;
    /** the id of the channel where admins and moderators of Community guilds receive notices from Discord */
    public_updates_channel_id?: Snowflake;
    /** the maximum amount of users in a video channel */
    max_video_channel_users?: number;
    /** the maximum amount of users in a stage video channel */
    max_stage_video_channel_users?: number;
    /** approximate number of members in this guild, returned from the GET /guilds/<id> and /users/@me/guilds endpoints when with_counts is true */
    approximate_member_count?: number;
    /** approximate number of non-offline members in this guild, returned from the GET /guilds/<id> and /users/@me/guilds endpoints when with_counts is true */
    approximate_presence_count?: number;
    /** the welcome screen of a Community guild, shown to new members, returned in an Invite's guild object */
    welcome_screen?: WelcomeScreenObject;
    /** guild NSFW level */
    nsfw_level?: GuildNSFWLevel;
    /** custom guild stickers */
    stickers?: StickerObject[];
    /** whether the guild has the boost progress bar enabled */
    premium_progress_bar_enabled?: boolean;
    /** the id of the channel where admins and moderators of Community guilds receive safety alerts from Discord */
    safety_alerts_channel_id?: Snowflake;
};

// https://discord.com/developers/docs/resources/application#install-params-object
export type InstallParamsObject = {
    /** Scopes to add the application to the server with */
    scopes: OAuth2Scopes[];
    /** Permissions to request for the bot role */
    permissions: string;
};

// https://discord.com/developers/docs/resources/application#application-object
export type ApplicationObject = {
    /** ID of the app */
    id: Snowflake;
    /** Name of the app */
    name: string;
    /** Icon hash of the app */
    icon?: string;
    /** Description of the app */
    description: string;
    /** List of RPC origin URLs, if RPC is enabled */
    rpc_origins?: string[];
    /** When false, only the app owner can add the app to guilds */
    bot_public: boolean;
    /** When true, the app's bot will only join upon completion of the full OAuth2 code grant flow */
    bot_require_code_grant: boolean;
    /** Partial user object for the bot user associated with the app */
    bot?: UserObject;
    /** URL of the app's Terms of Service */
    terms_of_service_url?: string;
    /** URL of the app's Privacy Policy */
    privacy_policy_url?: string;
    /** Partial user object for the owner of the app */
    owner?: UserObject;
    /** deprecated and will be removed in v11. An empty string. */
    summary: string;
    /** Hex encoded key for verification in interactions and the GameSDK's GetTicket */
    verify_key: string;
    /** If the app belongs to a team, this will be a list of the members of that team */
    team?: TeamObject;
    /** Guild associated with the app. For example, a developer support server. */
    guild_id?: Snowflake;
    /** Partial object of the associated guild */
    guild?: GuildObject;
    /** If this app is a game sold on Discord, this field will be the id of the "Game SKU" that is created, if exists */
    primary_sku_id?: Snowflake;
    /** If this app is a game sold on Discord, this field will be the URL slug that links to the store page */
    slug?: string;
    /** App's default rich presence invite cover image hash */
    cover_image?: string;
    /** App's public flags */
    flags?: number;
    /** Approximate count of guilds the app has been added to */
    approximate_guild_count?: number;
    /** Array of redirect URIs for the app */
    redirect_uris?: string[];
    /** Interactions endpoint URL for the app */
    interactions_endpoint_url?: string;
    /** Role connection verification URL for the app */
    role_connections_verification_url?: string;
    /** List of tags describing the content and functionality of the app. Max of 5 tags. */
    tags?: string[];
    /** Settings for the app's default in-app authorization link, if enabled */
    install_params?: InstallParamsObject;
    /** In preview. Default scopes and permissions for each supported installation context. Value for each key is an integration type configuration object */
    integration_types_config?: Record<ApplicationIntegrationType, boolean>;
    /** Default custom authorization URL for the app, if enabled */
    custom_install_url?: string;
};

// https://discord.com/developers/docs/interactions/application-commands#application-command-permissions-object-application-command-permissions-structure
export type GuildApplicationCommandPermissionObject = {
    /** ID of the role, user, or channel. It can also be a permission constant */
    id: Snowflake;
    /** role (1), user (2), or channel (3) */
    type: ApplicationCommandPermissionType;
    /** true to allow, false, to disallow */
    permission: boolean;
};

// https://discord.com/developers/docs/interactions/application-commands#application-command-permissions-object-guild-application-command-permissions-structure
export type GuildApplicationCommandPermissionsObject = {
    /** ID of the command or the application ID */
    id: Snowflake;
    /** ID of the application the command belongs to */
    application_id: Snowflake;
    /** ID of the guild */
    guild_id: Snowflake;
    /** Permissions for the command in the guild, max of 100 */
    permissions: GuildApplicationCommandPermissionObject[];
};

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object-trigger-metadata
export type AutomoderationRuleTriggerMetadataObject = {
    /** substrings which will be searched for in content (Maximum of 1000) */
    keyword_filter: string[];
    /** regular expression patterns which will be matched against content (Maximum of 10) */
    regex_patterns: string[];
    /** the internally pre-defined wordsets which will be searched for in content */
    presets: AutomoderationRuleKeywordPresetType[];
    /** substrings which should not trigger the rule (Maximum of 100 or 1000) */
    allow_list: string[];
    /** total number of unique role and user mentions allowed per message (Maximum of 50) */
    mention_total_limit: number;
    /** whether to automatically detect mention raids */
    mention_raid_protection_enabled: boolean;
};

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-action-object-action-metadata
export type AutmoderationActionMetadataObject = {
    /** channel to which user content should be logged */
    channel_id: Snowflake;
    /** timeout duration in seconds, maximum of 2419200 seconds (4 weeks) */
    duration_seconds: number;
    /** additional explanation that will be shown to members whenever their message is blocked, maximum of 150 characters */
    custom_message?: string;
};

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-action-object
export type AutomoderationActionObject = {
    /** the type of action */
    type: AutomoderationActionType;
    /** additional metadata needed during execution for this specific action type */
    metadata?: AutmoderationActionMetadataObject;
};

// https://discord.com/developers/docs/resources/auto-moderation#auto-moderation-rule-object
export type AutomoderationRuleObject = {
    /** the id of this rule */
    id: Snowflake;
    /** the id of the guild which this rule belongs to */
    guild_id: Snowflake;
    /** the rule name */
    name: string;
    /** the user which first created this rule */
    creator_id: Snowflake;
    /** the rule event type */
    event_type: AutomoderationRuleEventType;
    /** the rule trigger type */
    trigger_type: AutomoderationRuleTriggerType;
    /** the rule trigger metadata */
    trigger_metadata: AutomoderationRuleTriggerMetadataObject;
    /** the actions which will execute when the rule is triggered */
    actions: AutomoderationActionObject[];
    /** whether the rule is enabled */
    enabled: boolean;
    /** the role ids that should not be affected by the rule (Maximum of 20) */
    exempt_roles: Snowflake[];
    /** the channel ids that should not be affected by the rule (Maximum of 50) */
    exempt_channels: Snowflake[];
};

// https://discord.com/developers/docs/resources/channel#overwrite-object
export type OverwriteObject = {
    /** role or user id */
    id: Snowflake;
    /** either 0 (role) or 1 (member) */
    type: OverwriteObjectType;
    /** permission bit set */
    allow: string;
    /** permission bit set */
    deny: string;
};

// https://discord.com/developers/docs/resources/channel#thread-metadata-object
export type ThreadMetadataObject = {
    /** whether the thread is archived */
    archived: boolean;
    /** the thread will stop showing in the channel list after auto_archive_duration minutes of inactivity, can be set to: 60, 1440, 4320, 10080 */
    auto_archive_duration: number;
    /** timestamp when the thread's archive status was last changed, used for calculating recent activity */
    archive_timestamp: string;
    /** whether the thread is locked; when a thread is locked, only users with MANAGE_THREADS can unarchive it */
    locked: boolean;
    /** whether non-moderators can add other non-moderators to a thread; only available on private threads */
    invitable?: boolean;
    /** timestamp when the thread was created; only populated for threads created after 2022-01-09 */
    create_timestamp: string;
};

// https://discord.com/developers/docs/resources/guild#guild-member-object
export type GuildMemberObject = {
    /** the user this guild member represents */
    user?: UserObject;
    /** this user's guild nickname */
    nick?: string;
    /** the member's guild avatar hash */
    avatar?: string;
    /** array of role object ids */
    roles: Snowflake[];
    /** when the user joined the guild */
    joined_at: string;
    /** when the user started boosting the guild */
    premium_since?: string;
    /** whether the user is deafened in voice channels */
    deaf: boolean;
    /** whether the user is muted in voice channels */
    mute: boolean;
    /** guild member flags represented as a bit set, defaults to 0 */
    flags: number;
    /** whether the user has not yet passed the guild's Membership Screening requirements */
    pending?: boolean;
    /** total permissions of the member in the channel, including overwrites, returned when in the interaction object */
    permissions?: string;
    /** when the user's timeout will expire and the user will be able to communicate in the guild again, null or a time in the past if the user is not timed out */
    communication_disabled_until?: string;
    /** data for the member's guild avatar decoration */
    avatar_decoration_data?: AvatarDecorationDataObject;
};

// https://discord.com/developers/docs/resources/channel#thread-member-object
export type ThreadMemberObject = {
    /** ID of the thread */
    id?: Snowflake;
    /** ID of the user */
    user_id?: Snowflake;
    /** Time the user last joined the thread */
    join_timestamp: string;
    /** Any user-thread settings, currently only used for notifications */
    flags: number;
    /** Additional information about the user */
    member?: GuildMemberObject;
};

// https://discord.com/developers/docs/resources/channel#forum-tag-object
export type ForumTagObject = {
    /** the id of the tag */
    id: Snowflake;
    /** the name of the tag (0-20 characters) */
    name: string;
    /** whether this tag can only be added to or removed from threads by a member with the MANAGE_THREADS permission */
    moderated: boolean;
    /** the id of a guild's custom emoji */
    emoji_id?: string;
    /** the unicode character of the emoji */
    emoji_name?: string;
};

// https://discord.com/developers/docs/resources/channel#default-reaction-object
export type DefaultReactionObject = {
    /** the id of a guild's custom emoji */
    emoji_id?: string;
    /** the unicode character of the emoji */
    emoji_name?: string;
};

// https://discord.com/developers/docs/resources/channel#channel-object
export type ChannelObject = {
    /** the id of this channel */
    id: Snowflake;
    /** the type of channel */
    type: ChannelType;
    /** the id of the guild (may be missing for some channel objects received over gateway guild dispatches) */
    guild_id?: Snowflake;
    /** sorting position of the channel (channels with the same position are sorted by id) */
    position: number;
    /** explicit permission overwrites for members and roles */
    permission_overwrites: OverwriteObject[];
    /** the name of the channel (1-100 characters) */
    name: string;
    /** the channel topic (0-4096 characters for GUILD_FORUM and GUILD_MEDIA channels, 0-1024 characters for all others) */
    topic?: string;
    /** whether the channel is nsfw */
    nsfw?: boolean;
    /** the id of the last message sent in this channel (or thread for GUILD_FORUM or GUILD_MEDIA channels) (may not point to an existing or valid message or thread) */
    last_message_id?: Snowflake;
    /** the bitrate (in bits) of the voice channel */
    bitrate?: number;
    /** the user limit of the voice channel */
    user_limit?: number;
    /** amount of seconds a user has to wait before sending another message (0-21600); bots, as well as users with the permission manage_messages or manage_channel, are unaffected */
    rate_limit_per_user?: number;
    /** the recipients of the DM */
    recipients?: UserObject[];
    /** icon hash of the group DM */
    icon?: string;
    /** id of the creator of the group DM or thread */
    owner_id?: Snowflake;
    /** application id of the group DM creator if it is bot-created */
    application_id?: Snowflake;
    /** for group DM channels: whether the channel is managed by an application via the gdm.join OAuth2 scope */
    managed?: boolean;
    /** for guild channels: id of the parent category for a channel (each parent category can contain up to 50 channels), for threads: id of the text channel this thread was created */
    parent_id?: Snowflake;
    /** when the last pinned message was pinned. This may be null in events such as GUILD_CREATE when a message is not pinned. */
    last_pin_timestamp?: string;
    /** voice region id for the voice channel, automatic when set to null */
    rtc_region?: string;
    /** the camera video quality mode of the voice channel, 1 when not present */
    video_quality_mode?: VideoQualityMode;
    /** number of messages (not including the initial message or deleted messages) in a thread. */
    message_count?: number;
    /** an approximate count of users in a thread, stops counting at 50 */
    member_count?: number;
    /** thread-specific fields not needed by other channels */
    thread_metadata?: ThreadMetadataObject;
    /** thread member object for the current user, if they have joined the thread, only included on certain API endpoints */
    member?: ThreadMemberObject;
    /** default duration, copied onto newly created threads, in minutes, threads will stop showing in the channel list after the specified period of inactivity, can be set to: 60, 1440, 4320, 10080 */
    default_auto_archive_duration?: number;
    /** computed permissions for the invoking user in the channel, including overwrites, only included when part of the resolved data received on a slash command interaction. This does not include implicit permissions, which may need to be checked separately */
    permissions?: string;
    /** channel flags combined as a bitfield */
    flags?: ChannelFlags;
    /** number of messages ever sent in a thread, it's similar to message_count on message creation, but will not decrement the number when a message is deleted */
    total_message_sent?: number;
    /** the set of tags that can be used in a GUILD_FORUM or a GUILD_MEDIA channel */
    available_tags?: ForumTagObject[];
    /** the IDs of the set of tags that have been applied to a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
    applied_tags?: Snowflake[];
    /** the emoji to show in the add reaction button on a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
    default_reaction_emoji?: DefaultReactionObject;
    /** the initial rate_limit_per_user to set on newly created threads in a channel. this field is copied to the thread at creation time and does not live update. */
    default_thread_rate_limit_per_user?: number;
    /** the default sort order type used to order posts in GUILD_FORUM and GUILD_MEDIA channels. Defaults to null, which indicates a preferred sort order hasn't been set by a channel admin */
    default_sort_order?: SortOrderType;
    /** the default forum layout view used to display posts in GUILD_FORUM channels. Defaults to 0, which indicates a layout view has not been set by a channel admin */
    default_forum_layout?: ForumLayoutType;
};

// https://discord.com/developers/docs/monetization/entitlements#entitlement-object
export type EntitlementObject = {
    /** ID of the entitlement */
    id: Snowflake;
    /** ID of the SKU */
    sku_id: Snowflake;
    /** ID of the parent application */
    application_id: Snowflake;
    /** ID of the user that is granted access to the entitlement's sku */
    user_id?: Snowflake;
    /** Type of entitlement */
    type: EntitlementType;
    /** Entitlement was deleted */
    deleted: boolean;
    /** Start date at which the entitlement is valid. Not present when using test entitlements. */
    starts_at?: string;
    /** Date at which the entitlement is no longer valid. Not present when using test entitlements. */
    ends_at?: string;
    /** ID of the guild that is granted access to the entitlement's sku */
    guild_id?: Snowflake;
    /** For consumable items, whether or not the entitlement has been consumed */
    consumed?: boolean;
};

// https://discord.com/developers/docs/resources/voice#voice-state-object
export type VoiceStateObject = {
    /** the guild id this voice state is for */
    guild_id?: Snowflake;
    /** the channel id this user is connected to */
    channel_id?: Snowflake;
    /** the user id this voice state is for */
    user_id: Snowflake;
    /** the guild member this voice state is for */
    member?: GuildMemberObject;
    /** the session id for this voice state */
    session_id: string;
    /** whether this user is deafened by the server */
    deaf: boolean;
    /** whether this user is muted by the server */
    mute: boolean;
    /** whether this user is locally deafened */
    self_deaf: boolean;
    /** whether this user is locally muted */
    self_mute: boolean;
    /** whether this user is streaming using "Go Live" */
    self_stream?: boolean;
    /** whether this user's camera is enabled */
    self_video: boolean;
    /** whether this user's permission to speak is denied */
    suppress: boolean;
    /** the time at which the user requested to speak */
    request_to_speak_timestamp?: string;
};

// https://discord.com/developers/docs/topics/gateway-events#client-status-object
export type ClientStatusObject = {
    /** User's status set for an active desktop (Windows, Linux, Mac) application session */
    desktop?: string;
    /** User's status set for an active mobile (iOS, Android) application session */
    mobile?: string;
    /** User's status set for an active web (browser, bot user) application session */
    web?: string;
};

// https://discord.com/developers/docs/topics/gateway-events#presence-update
export type PresenceUpdateObject = {
    /** User whose presence is being updated */
    user: UserObject;
    /** ID of the guild */
    guild_id: Snowflake;
    /** Either "idle", "dnd", "online", or "offline" */
    status: string;
    /** User's current activities */
    activities: ActivityObject[];
    /** User's platform-dependent status */
    client_status: ClientStatusObject;
};

// https://discord.com/developers/docs/resources/stage-instance#stage-instance-object
export type StageInstanceObject = {
    /** The id of this Stage instance */
    id: Snowflake;
    /** The guild id of the associated Stage channel */
    guild_id: Snowflake;
    /** The id of the associated Stage channel */
    channel_id: Snowflake;
    /** The topic of the Stage instance (1-120 characters) */
    topic: string;
    /** The privacy level of the Stage instance */
    privacy_level: PrivacyLevel;
    /** Whether or not Stage Discovery is disabled (deprecated) */
    discoverable_disabled: boolean;
    /** The id of the scheduled event for this Stage instance */
    guild_scheduled_event_id?: Snowflake;
};

// https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object-guild-scheduled-event-entity-metadata
export type GuildScheduledEventEntityMetadata = {
    /** location of the event (1-100 characters) */
    location: string;
};

// https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-object
export type GuildScheduledEventObject = {
    /** the id of the scheduled event */
    id: Snowflake;
    /** the guild id which the scheduled event belongs to */
    guild_id: Snowflake;
    /** the channel id in which the scheduled event will be hosted, or null if scheduled entity type is EXTERNAL */
    channel_id?: Snowflake;
    /** the id of the user that created the scheduled event */
    creator_id?: Snowflake;
    /** the name of the scheduled event (1-100 characters) */
    name: string;
    /** the description of the scheduled event (1-1000 characters) */
    description?: string;
    /** the time the scheduled event will start */
    scheduled_start_time: string;
    /** the time the scheduled event will end, required if entity_type is EXTERNAL */
    scheduled_end_time?: string;
    /** the privacy level of the scheduled event */
    privacy_level: PrivacyLevel;
    /** the status of the scheduled event */
    status: GuildScheduledEventStatus;
    /** the type of the scheduled event */
    entity_type: GuildScheduledEventEntityType;
    /** the id of an entity associated with a guild scheduled event */
    entity_id?: Snowflake;
    /** additional metadata for the guild scheduled event */
    entity_metadata?: GuildScheduledEventEntityMetadata;
    /** the user that created the scheduled event */
    creator?: UserObject;
    /** the number of users subscribed to the scheduled event */
    user_count: number;
    /** the cover image hash of the scheduled event */
    image?: string;
};

// https://discord.com/developers/docs/resources/guild#integration-account-object
export type IntegrationAccountObject = {
    /** id of the account */
    id: string;
    /** name of the account */
    name: string;
};

// https://discord.com/developers/docs/resources/guild#integration-object
export type IntegrationObject = {
    /** integration id */
    id: Snowflake;
    /** integration name */
    name: string;
    /** integration type (twitch, youtube, discord, or guild_subscription) */
    type: IntegrationType;
    /** is this integration enabled */
    enabled: boolean;
    /** is this integration syncing */
    syncing?: boolean;
    /** id that this integration uses for "subscribers" */
    role_id?: Snowflake;
    /** whether emoticons should be synced for this integration (twitch only currently) */
    enable_emoticons?: boolean;
    /** the behavior of expiring subscribers */
    expire_behaviour?: IntegrationExpireBehaviours;
    /** the grace period (in days) before expiring subscribers */
    expire_grace_period?: number;
    /** user for this integration */
    user?: UserObject;
    /** integration account information */
    account: IntegrationAccountObject;
    /** when this integration was last synced */
    synced_at?: string;
    /** how many subscribers this integration has */
    subscriber_count?: number;
    /** has this integration been revoked */
    revoked?: boolean;
    /** The bot/OAuth2 application for discord integrations */
    application?: IntegrationApplicationObject;
    /** the scopes the application has been authorized for */
    scopes?: OAuth2Scopes[];
};

// https://discord.com/developers/docs/resources/channel#channel-mention-object
export type ChannelMentionObject = {
    /** id of the channel */
    id: Snowflake;
    /** id of the guild containing the channel */
    guild_id: Snowflake;
    /** the type of channel */
    type: ChannelType;
    /** the name of the channel */
    name: string;
};

// https://discord.com/developers/docs/resources/channel#attachment-object
export type AttachmentObject = Partial<{
    /** attachment id */
    id: Snowflake;
    /** name of file attached */
    filename: string;
    /** the title of the file */
    title?: string;
    /** description for the file (max 1024 characters) */
    description?: string;
    /** the attachment's media type */
    content_type?: string;
    /** size of file in bytes */
    size: number;
    /** source url of file */
    url: string;
    /** a proxied url of file */
    proxy_url: string;
    /** height of file (if image) */
    height?: number;
    /** width of file (if image) */
    width?: number;
    /** whether this attachment is ephemeral */
    ephemeral?: boolean;
    /** the duration of the audio file (currently for voice messages) */
    duration_secs?: number;
    /** base64 encoded bytearray representing a sampled waveform (currently for voice messages) */
    waveform?: string;
    /** attachment flags combined as a bitfield */
    flags: number;
}>;

// https://discord.com/developers/docs/resources/channel#embed-object-embed-footer-structure
export type EmbedFooterObject = {
    /** footer text */
    text: string;
    /** url of footer icon (only supports http(s) and attachments) */
    icon_url?: string;
    /** a proxied url of footer icon */
    proxy_icon_url?: string;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-image-structure
export type EmbedImageObject = {
    /** source url of image (only supports http(s) and attachments) */
    url: string;
    /** a proxied url of the image */
    proxy_url?: string;
    /** height of image */
    height?: number;
    /** width of image */
    width?: number;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-provider-structure
export type EmbedProviderObject = {
    /** name of provider */
    name?: string;
    /** url of provider */
    url?: string;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-author-structure
export type EmbedAuthorObject = {
    /** name of author */
    name: string;
    /** url of author (only supports http(s)) */
    url?: string;
    /** url of author icon (only supports http(s) and attachments) */
    icon_url?: string;
    /** a proxied url of author icon */
    proxy_icon_url?: string;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-field-structure
export type EmbedFieldObject = {
    /** name of the field */
    name: string;
    /** value of the field */
    value: string;
    /** whether or not this field should display inline */
    inline?: boolean;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-thumbnail-structure
export type EmbedThumbnailObject = {
    /** source url of thumbnail (only supports http(s) and attachments) */
    url: string;
    /** a proxied url of the thumbnail */
    proxy_url?: string;
    /** height of thumbnail */
    height?: number;
    /** width of thumbnail */
    width?: number;
};

// https://discord.com/developers/docs/resources/channel#embed-object-embed-video-structure
export type EmbedVideoObject = {
    /** source url of video */
    url: string;
    /** a proxied url of the video */
    proxy_url?: string;
    /** height of video */
    height?: number;
    /** width of video */
    width?: number;
};

// https://discord.com/developers/docs/resources/message#embed-object
export type EmbedObject = {
    /** title of embed */
    title?: string;
    /** type of embed (always "rich" for webhook embeds) */
    type?: EmbedType;
    /** description of embed */
    description?: string;
    /** url of embed */
    url?: string;
    /** timestamp of embed content */
    timestamp?: string;
    /** color code of the embed */
    color?: number;
    /** footer information */
    footer?: EmbedFooterObject;
    /** image information */
    image?: EmbedImageObject;
    /** thumbnail information */
    thumbnail?: EmbedThumbnailObject;
    /** video information */
    video?: EmbedVideoObject;
    /** provider information */
    provider?: EmbedProviderObject;
    /** author information */
    author?: EmbedAuthorObject;
    /** fields information, max of 25 */
    fields?: EmbedFieldObject[];
};

// https://discord.com/developers/docs/resources/channel#reaction-count-details-object
export type ReactionCountDetailsObject = {
    /** Count of super reactions */
    burst: number;
    /** Count of normal reactions */
    normal: number;
};

// https://discord.com/developers/docs/resources/channel#reaction-object
export type ReactionObject = {
    /** Total number of times this emoji has been used to react (including super reacts) */
    count: number;
    /** Reaction count details object */
    count_details: ReactionCountDetailsObject;
    /** Whether the current user reacted using this emoji */
    me: boolean;
    /** Whether the current user super-reacted using this emoji */
    me_burst: boolean;
    /** emoji information */
    emoji: EmojiObject;
    /** HEX colors used for super reaction */
    burst_colors: string[];
};

// https://discord.com/developers/docs/resources/channel#message-object-message-activity-structure
export type MessageActivityObject = {
    /** type of message activity */
    type: MessageActivityType;
    /** party_id from a Rich Presence event */
    party_id: string;
};

// https://discord.com/developers/docs/resources/channel#message-reference-object-message-reference-structure
export type MessageReferenceObject = {
    /** type of reference. */
    type?: MessageReferenceType;
    /** id of the originating message */
    message_id?: Snowflake;
    /** id of the originating message's channel */
    channel_id?: Snowflake;
    /** id of the originating message's guild */
    guild_id?: Snowflake;
    /** when sending, whether to error if the referenced message doesn't exist instead of sending as a normal (non-reply) message, default true */
    fail_if_not_exists?: boolean;
};

// https://discord.com/developers/docs/resources/channel#message-interaction-metadata-object-message-interaction-metadata-structure
export type MessageInteractionMetadatObject = {
    /** ID of the interaction */
    id: Snowflake;
    /** Type of interaction */
    type: InteractionType;
    /** User who triggered the interaction */
    user: UserObject;
    /** IDs for installation context(s) related to an interaction. Details in Authorizing Integration Owners Object */
    authorizing_integration_owners: Record<ApplicationIntegrationType, Snowflake>;
    /** ID of the original response message, present only on follow-up messages */
    original_response_message_id?: Snowflake;
    /** ID of the message that contained interactive component, present only on messages created from component interactions */
    interacted_message_id?: Snowflake;
    /** Metadata for the interaction that was used to open the modal, present only on modal submit interactions */
    triggering_interaction_metadata: MessageInteractionMetadatObject;
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#message-interaction-object-message-interaction-structure
export type MessageInteractionObject = {
    /** ID of the interaction */
    id: string;
    /** Type of interaction */
    type: InteractionType;
    /** Name of the application command, including subcommands and subcommand groups */
    name: string;
    /** User who invoked the interaction */
    user: UserObject;
    /** Member who invoked the interaction in the guild */
    member?: GuildMemberObject;
};

// https://discord.com/developers/docs/interactions/message-components#select-menu-object-select-option-structure
export type SelectOptionObject = {
    /** User-facing name of the option; max 100 characters */
    label: string;
    /** Dev-defined value of the option; max 100 characters */
    value: string;
    /** Additional description of the option; max 100 characters */
    description?: string;
    /** id, name, and animated */
    emoji?: EmojiObject;
    /** Will show this option as selected by default */
    default?: boolean;
};

// https://discord.com/developers/docs/interactions/message-components#select-menu-object-select-default-value-structure
export type SelectDefaultValueObject = {
    /** ID of a user, role, or channel */
    id: Snowflake;
    /** Type of value that id represents. Either "user", "role", or "channel" */
    type: string;
};

// https://discord.com/developers/docs/interactions/message-components#action-rows
export type ActionRowComponentObject = {
    /** 1 for an action row. */
    type: number;
    /** range of component objects */
    components: ComponentObjects[];
};

// https://discord.com/developers/docs/interactions/message-components#button-object
export type ButtonComponentObject = Partial<{
    /** 2 for a button */
    type: number;
    /** A button style */
    style: ButtonStyle;
    /** Text that appears on the button; max 80 characters */
    label?: string;
    /** name, id, and animated */
    emoji?: EmojiObject;
    /** Developer-defined identifier for the button; max 100 characters */
    custom_id?: string;
    /** Identifier for a purchasable SKU, only available when using premium-style buttons */
    sku_id?: string;
    /** URL for link-style buttons */
    url?: string;
    /** Whether the button is disabled (defaults to false) */
    disabled?: boolean;
}>;

// https://discord.com/developers/docs/interactions/message-components#select-menu-object
export type SelectMenuComponentObject = {
    /** Type of select menu component (text: 3, user: 5, role: 6, mentionable: 7, channels: 8) */
    type: number;
    /** ID for the select menu; max 100 characters */
    custom_id: string;
    /** Specified choices in a select menu (only required and available for string selects (type 3); max 25 */
    options?: SelectOptionObject[];
    /** List of channel types to include in the channel select component (type 8) */
    channel_types?: ChannelType[];
    /** Placeholder text if nothing is selected; max 150 characters */
    placeholder?: string;
    /** List of default values for auto-populated select menu components; number of default values must be in the range defined by min_values and max_values */
    default_values?: SelectDefaultValueObject[];
    /** Minimum number of items that must be chosen (defaults to 1); min 0, max 25 */
    min_values?: number;
    /** Maximum number of items that can be chosen (defaults to 1); max 25 */
    max_values?: number;
    /** Whether select menu is disabled (defaults to false) */
    disabled?: boolean;
};

// https://discord.com/developers/docs/interactions/message-components#select-menu-object
export type TextInputComponentObject = {
    /** 4 for a text input */
    type: number;
    /** Developer-defined identifier for the input; max 100 characters */
    custom_id: string;
    /** The Text Input Style */
    style: TextInputStyles;
    /** Label for this component; max 45 characters */
    label: string;
    /** Minimum input length for a text input; min 0, max 4000 */
    min_length?: number;
    /** Maximum input length for a text input; min 1, max 4000 */
    max_length?: number;
    /** Whether this component is required to be filled (defaults to true) */
    required?: boolean;
    /** Pre-filled value for this component; max 4000 characters */
    value?: string;
    /** Custom placeholder text if the input is empty; max 100 characters */
    placeholder?: string;
};

// https://discord.com/developers/docs/interactions/message-components#message-components
export type ComponentObjects =
    | ActionRowComponentObject
    | ButtonComponentObject
    | SelectMenuComponentObject
    | TextInputComponentObject;

// https://discord.com/developers/docs/resources/sticker#sticker-item-object
export type SitckerItemObject = {
    /** id of the sticker */
    id: Snowflake;
    /** name of the sticker */
    name: string;
    /** type of sticker format */
    format_type: StickerFormatType;
};

// https://discord.com/developers/docs/resources/channel#role-subscription-data-object
export type RoleSubscriptionDataObject = {
    /** the id of the sku and listing that the user is subscribed to */
    role_subscription_listing_id: Snowflake;
    /** the name of the tier that the user is subscribed to */
    tier_name: string;
    /** the cumulative number of months that the user has been subscribed for */
    total_months_subscribed: number;
    /** whether this notification is for a renewal rather than a new purchase */
    is_renewal: boolean;
};

// https://discord.com/developers/docs/resources/poll#poll-media-object-poll-media-object-structure
export type PollMediaObject = {
    /** The text of the field */
    text?: string;
    /** The emoji of the field */
    emoji?: Partial<EmojiObject>;
};

// https://discord.com/developers/docs/resources/poll#poll-answer-object-poll-answer-object-structure
export type PollAnswerObject = {
    /** The ID of the answer */
    answer_id: number;
    /** The data of the answer */
    poll_media: PollMediaObject;
};

// https://discord.com/developers/docs/resources/poll#poll-results-object-poll-answer-count-object-structure
export type PollAnswerCountObject = {
    /** The answer_id */
    id: number;
    /** The number of votes for this answer */
    count: number;
    /** Whether the current user voted for this answer */
    me_voted: boolean;
};

// https://discord.com/developers/docs/resources/poll#poll-results-object-poll-results-object-structure
export type PollResultObject = {
    /** Whether the votes have been precisely counted */
    is_finalized: boolean;
    /** The counts for each answer */
    answer_counts: PollAnswerCountObject[];
};

// https://discord.com/developers/docs/resources/poll#poll-object
export type PollObject = {
    /** The question of the poll. Only text is supported. */
    question: PollMediaObject;
    /** Each of the answers available in the poll. */
    answers: PollAnswerObject[];
    /** The time when the poll ends. */
    expiry?: string;
    /** Whether a user can select multiple answers */
    // fixme: for some reason luau's type system doesn't like this being a `boolean`????
    allow_multiselect: boolean;
    /** The layout type of the poll */
    layout_type: PollLayoutType;
    /** The results of the poll */
    results?: PollResultObject;
};

// https://discord.com/developers/docs/resources/channel#message-call-object
export type MessageCallObject = {
    /** array of user object ids that participated in the call */
    participants: UserObject[];
    /** time when call ended */
    ended_timestamp: string;
};

// https://discord.com/developers/docs/resources/channel#message-object
export type MessageObject = {
    /** id of the message */
    id?: Snowflake;
    /** id of the channel the message was sent in */
    channel_id?: Snowflake;
    /** the author of this message (not guaranteed to be a valid user, see below) */
    author?: UserObject;
    /** contents of the message */
    content?: string;
    /** when this message was sent */
    timestamp?: string;
    /** when this message was edited (or null if never) */
    edited_timestamp?: string;
    /** whether this was a TTS message */
    tts?: boolean;
    /** whether this message mentions everyone */
    mention_everyone?: boolean;
    /** users specifically mentioned in the message */
    mentions?: UserObject[];
    /** roles specifically mentioned in this message */
    mention_roles?: GuildRoleObject[];
    /** channels specifically mentioned in this message */
    mention_channels?: ChannelMentionObject[];
    /** any attached files */
    attachments?: AttachmentObject[];
    /** any embedded content */
    embeds?: EmbedObject[];
    /** reactions to the message */
    reactions?: ReactionObject[];
    /** used for validating a message was sent */
    nonce?: string;
    /** whether this message is pinned */
    pinned?: boolean;
    /** if the message is generated by a webhook, this is the webhook's id */
    webhook_id?: Snowflake;
    /** type of message */
    type?: MessageType;
    /** sent with Rich Presence-related chat embeds */
    activity?: MessageActivityObject;
    /** sent with Rich Presence-related chat embeds */
    application?: ApplicationObject;
    /** if the message is an Interaction or application-owned webhook, this is the id of the application */
    application_id?: Snowflake;
    /** data showing the source of a crosspost, channel follow add, pin, or reply message */
    message_reference?: MessageReferenceObject;
    /** message flags combined as a bitfield */
    flags?: number;
    /** the message associated with the message_reference */
    referenced_message?: MessageObject;
    /** In preview. Sent if the message is sent as a result of an interaction */
    interaction_metadata?: MessageInteractionMetadatObject;
    /** Deprecated in favor of interaction_metadata; sent if the message is a response to an interaction */
    interaction?: MessageInteractionObject;
    /** the thread that was started from this message, includes thread member object */
    thread?: ChannelObject;
    /** sent if the message contains components like buttons, action rows, or other interactive components */
    components?: ComponentObjects[];
    /** sent if the message contains stickers */
    sticker_items?: SitckerItemObject[];
    /** Deprecated the stickers sent with the message */
    stickers?: StickerObject[];
    /** A generally increasing integer (there may be gaps or duplicates) that represents the approximate position of the message in a thread, it can be used to estimate the relative position of the message in a thread in company with total_message_sent on parent thread */
    position?: number;
    /** data of the role subscription purchase or renewal that prompted this ROLE_SUBSCRIPTION_PURCHASE message */
    role_subscription_data?: RoleSubscriptionDataObject;
    /** data for users, members, channels, and roles in the message's auto-populated select menus */
    resolved?: ResolvedDataStructure;
    /** the poll associated with the message */
    poll?: PollObject;
    /** the call associated with the message */
    call?: MessageCallObject;
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-resolved-data-structure
export type ResolvedDataStructure = {
    /** the ids and User objects */
    users?: Record<Snowflake, UserObject>;
    /** the ids and partial Member objects */
    members?: Record<Snowflake, GuildMemberObject>;
    /** the ids and Role objects */
    roles?: Record<Snowflake, GuildRoleObject>;
    /** the ids and partial Channel objects */
    channels?: Record<Snowflake, ChannelObject>;
    /** the ids and partial Message objects */
    messages?: Record<Snowflake, MessageObject>;
    /** the ids and attachment objects */
    attachments?: Record<Snowflake, AttachmentObject>;
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-application-command-interaction-data-option-structure]
export type ApplicationCommandInteractionDataOptionObject = {
    /** Name of the parameter */
    name: string;
    /** Value of application command option type */
    type: ApplicationCommandOptionType;
    /** Value of the option resulting from user input */
    value?: string | number | boolean;
    /** Present if this option is a group or subcommand */
    options?: ApplicationCommandInteractionDataOptionObject[];
    /** true if this option is the currently focused option for autocomplete */
    focused?: boolean;
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-data
export type InteractionDataObject = {
    /** the ID of the invoked command */
    id: Snowflake;
    /** the name of the invoked command */
    name: string;
    /** the type of the invoked command */
    type: number;
    /** converted users + roles + channels + attachments */
    resolved?: ResolvedDataStructure;
    /** the params + values from the user */
    options?: ApplicationCommandInteractionDataOptionObject[];
    /** the id of the guild the command is registered to */
    guild_id?: Snowflake;
    /** id of the user or message targeted by a user or message command, */
    target_id?: Snowflake;
    /** custom_id of the component */
    custom_id?: string;
    /** type of the component */
    component_type?: number;
    /** Values the user selected in a select menu component */
    values?: SelectOptionObject[];
    /** Resolved entities from selected options */
    components?: ComponentObjects[];
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-object-interaction-structure
export type InteractionObject = {
    /** ID of the interaction */
    id: Snowflake;
    /** ID of the application this interaction is for */
    application_id: Snowflake;
    /** Type of interaction */
    type: InteractionType;
    /** Interaction data payload */
    data?: InteractionDataObject;
    /** Guild that the interaction was sent from */
    guild?: GuildObject;
    /** Guild that the interaction was sent from */
    guild_id?: Snowflake;
    /** Channel that the interaction was sent from */
    channel?: ChannelObject;
    /** Channel that the interaction was sent from */
    channel_id?: Snowflake;
    /** Guild member data for the invoking user, including permissions */
    member?: GuildMemberObject;
    /** User object for the invoking user, if invoked in a DM */
    user?: UserObject;
    /** Continuation token for responding to the interaction */
    token: string;
    /** Read-only property, always 1 */
    version: number;
    /** For components, the message they were attached to */
    message?: MessageObject;
    /** Bitwise set of permissions the app has in the source location of the interaction */
    app_permissions: string;
    /** Selected language of the invoking user */
    locale?: LanguageLocales;
    /** Guild's preferred locale, if invoked in a guild */
    guild_locale?: LanguageLocales;
    /** For monetized apps, any entitlements for the invoking user, representing access to premium SKUs */
    entitlements: EntitlementObject[];
    /** Mapping of installation contexts that the interaction was authorized for to related user or guild IDs. See Authorizing Integration Owners Object for details */
    authorizing_integration_owners: IntegrationType[];
    /** Context where the interaction was triggered from */
    context: InteractionContextType;
};

// https://discord.com/developers/docs/resources/application-role-connection-metadata#application-role-connection-metadata-object
export type ApplicationRoleConnectionMetadataObject = {
    /** type of metadata value */
    type: ApplicationRoleConnectionMetadataType;
    /** dictionary key for the metadata field (must be a-z, 0-9, or _ characters; 1-50 characters) */
    key: string;
    /** name of the metadata field (1-100 characters) */
    name: string;
    /** translations of the name */
    name_localizations?: Record<LanguageLocales, string>;
    /** description of the metadata field (1-200 characters) */
    description: string;
    /** translations of the description */
    description_localizations?: Record<LanguageLocales, string>;
};

// https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-option-choice-structure
export type ApplicationCommandOptionChoiceObject = {
    /** 1-100 character choice name */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<LanguageLocales, string>;
    /** Value for the choice, up to 100 characters if string */
    value: string | number;
};

// https://discord.com/developers/docs/interactions/application-commands#application-command-object-application-command-option-structure
export type ApplicationCommandOptionObject = {
    /** Type of option */
    type: ApplicationCommandOptionType;
    /** 1-32 character name */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<LanguageLocales, string>;
    /** 1-100 character description */
    description?: string;
    /** Localization dictionary for the description field. Values follow the same restrictions as description */
    description_localizations?: Record<LanguageLocales, string>;
    /** Whether the parameter is required or optional, default false */
    required?: boolean;
    /** Choices for the user to pick from, max 25 */
    choices: ApplicationCommandOptionChoiceObject[];
    /** If the option is a subcommand or subcommand group type, these nested options will be the parameters or subcommands respectively; up to 25 */
    options?: ApplicationCommandOptionObject[];
    /** The channels shown will be restricted to these types */
    channel_types?: ChannelType[];
    /** The minimum value permitted */
    min_value?: number;
    /** The maximum value permitted */
    max_value?: number;
    /** The minimum allowed length (minimum of 0, maximum of 6000) */
    min_length?: number;
    /** The maximum allowed length (minimum of 1, maximum of 6000) */
    max_length?: number;
    /** If autocomplete interactions are enabled for this option */
    autocomplete?: boolean;
};

// https://discord.com/developers/docs/interactions/application-commands#application-command-object
export type ApplicationCommandObject = {
    /** Unique ID of command */
    id?: Snowflake;
    /** Type of command, defaults to 1 */
    type?: ApplicationCommandType;
    /** ID of the parent application */
    application_id?: Snowflake;
    /** Guild ID of the command, if not global */
    guild_id?: Snowflake;
    /** Name of command, 1-32 characters */
    name: string;
    /** Localization dictionary for name field. Values follow the same restrictions as name */
    name_localizations?: Record<LanguageLocales, string>;
    /** Description for CHAT_INPUT commands, 1-100 characters. Empty string for USER and MESSAGE commands */
    description: string;
    /** Localization dictionary for description field. Values follow the same restrictions as description */
    description_localizations?: Record<LanguageLocales, string>;
    /** Parameters for the command, max of 25 */
    options?: ApplicationCommandOptionObject[];
    /** Set of permissions represented as a bit set */
    default_member_permissions?: string;
    /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
    dm_permission?: string;
    /** Not recommended for use as field will soon be deprecated. Indicates whether the command is enabled by default when the app is added to a guild, defaults to true */
    default_permission?: boolean;
    /** Indicates whether the command is age-restricted, defaults to false */
    nsfw?: boolean;
    /** Installation contexts where the command is available, only for globally-scoped commands. Defaults to your app's configured contexts */
    integration_types?: IntegrationType[];
    /** Interaction context(s) where the command can be used, only for globally-scoped commands. By default, all interaction context types included for new commands. */
    contexts?: InteractionContextType[];
    /** Autoincrementing version identifier updated during substantial record changes */
    version?: Snowflake;
};

// https://discord.com/developers/docs/resources/audit-log#audit-log-change-object
export type AuditLogChangeObject = {
    /** New value of the key */
    new_value?: any;
    /** Old value of the key */
    old_value?: any;
    /** Name of the changed entity, with a few exceptions */
    key: string;
};

// https://discord.com/developers/docs/resources/audit-log#audit-log-entry-object-optional-audit-entry-info
export type OptionalAuditEntryInfoObject = {
    /** ID of the app whose permissions were targeted */
    application_id: Snowflake;
    /** Name of the Auto Moderation rule that was triggered */
    auto_moderation_rule_name: string;
    /** Trigger type of the Auto Moderation rule that was triggered */
    auto_moderation_rule_trigger_type: AutomoderationRuleTriggerType;
    /** Channel in which the entities were targeted */
    channel_id: Snowflake;
    /** Number of entities that were targeted */
    count: string;
    /** Number of days after which inactive members were kicked */
    delete_member_days: string;
    /** ID of the overwritten entity */
    id: Snowflake;
    /** Number of members removed by the prune */
    members_removed: string;
    /** ID of the message that was targeted */
    message_id: Snowflake;
    /** Name of the role if type is "0" (not present if type is "1") */
    role_name: string;
    /** Type of overwritten entity - role ("0") or member ("1") */
    type: string;
    /** The type of integration which performed the action */
    integration_type: IntegrationType;
};

// https://discord.com/developers/docs/resources/audit-log#audit-log-entry-object
export type AuditLogEntryObject = {
    /** ID of the affected entity (webhook, user, role, etc.) */
    target_id?: string;
    /** Changes made to the target_id */
    changes?: AuditLogChangeObject[];
    /** User or app that made the changes */
    user_id?: Snowflake;
    /** ID of the entry */
    id: Snowflake;
    /** Type of action that occurred */
    action_type: AuditLogEventType;
    /** Additional info for certain event types */
    options?: OptionalAuditEntryInfoObject; // Based on Discord docs, this is an object, not an array.
    /** Reason for the change (1-512 characters) */
    reason?: string;
    /** ID of the guild this entry is for (only in Guild Audit Log Entry Create event) */
    guild_id?: Snowflake;
};

// https://discord.com/developers/docs/resources/webhook#webhook-object
export type WebhookObject = {
    /** the id of the webhook */
    id: Snowflake;
    /** the type of the webhook */
    type: WebhookType;
    /** the guild id this webhook is for, if any */
    guild_id?: Snowflake;
    /** the channel id this webhook is for, if any */
    channel_id?: Snowflake;
    /** the user this webhook was created by (not returned when getting a webhook with its token) */
    user?: UserObject;
    /** the default name of the webhook */
    name?: string;
    /** the default user avatar hash of the webhook */
    avatar?: string;
    /** the secure token of the webhook (returned for Incoming Webhooks) */
    token?: string;
    /** the bot/OAuth2 application that created this webhook */
    application_id?: Snowflake;
    /** the guild of the channel that this webhook is following (returned for Channel Follower Webhooks) */
    source_guild?: GuildObject;
    /** the channel that this webhook is following (returned for Channel Follower Webhooks) */
    source_channel?: ChannelObject;
    /** the url used for executing the webhook (returned by the webhooks OAuth2 flow) */
    url?: string;
};

// https://discord.com/developers/docs/resources/audit-log#audit-log-object
export type AuditLogObject = {
    /** List of application commands referenced in the audit log */
    application_commands: ApplicationCommandObject[];
    /** List of audit log entries, sorted from most to least recent */
    audit_log_entries: AuditLogEntryObject[];
    /** List of auto moderation rules referenced in the audit log */
    auto_moderation_rules: AutomoderationRuleObject[];
    /** List of guild scheduled events referenced in the audit log */
    guild_scheduled_events: GuildScheduledEventObject[];
    /** List of partial integration objects */
    integrations: IntegrationObject[];
    /** List of threads referenced in the audit log* */
    threads: ChannelObject[];
    /** List of users referenced in the audit log */
    users: UserObject[];
    /** List of webhooks referenced in the audit log */
    webhooks: WebhookObject[];
};

// https://discord.com/developers/docs/resources/invite#invite-object
export type InviteObject = {
    /** the type of invite */
    type: InviteTypes;
    /** the invite code (unique ID) */
    code: string;
    /** the guild this invite is for */
    guild?: GuildObject;
    /** the channel this invite is for */
    channel?: ChannelObject;
    /** the user who created the invite */
    inviter?: UserObject;
    /** the type of target for this voice channel invite */
    target_type: InviteTargetTypes;
    /** the user whose stream to display for this voice channel stream invite */
    target_user?: UserObject;
    /** the embedded application to open for this voice channel embedded application invite */
    target_application?: ApplicationObject;
    /** approximate count of online members, returned from the GET /invites/<code> endpoint when with_counts is true */
    approximate_presence_count?: number;
    /** approximate count of total members, returned from the GET /invites/<code> endpoint when with_counts is true */
    approximate_member_count?: number;
    /** the expiration date of this invite, returned from the GET /invites/<code> endpoint when with_expiration is true */
    expires_at?: string;
    /** stage instance data if there is a public Stage instance in the Stage channel this invite is for (deprecated) */
    stage_instance?: StageInstanceObject;
    /** guild scheduled event data, only included if guild_scheduled_event_id contains a valid guild scheduled event id */
    guild_scheduled_event?: GuildScheduledEventObject;
};

// https://discord.com/developers/docs/resources/guild#get-guild-vanity-url
export type GuildVanityUrl = {
    code: string;
    uses: number;
};

// https://discord.com/developers/docs/resources/invite#invite-metadata-object
export type InviteMetadataObject = {
    /** number of times this invite has been used */
    uses: number;
    /** max number of times this invite can be used */
    max_uses: number;
    /** duration (in seconds) after which the invite expires */
    max_age: number;
    /** whether this invite only grants temporary membership */
    temporary: boolean;
    /** when this invite was created */
    created_at: string;
};

// https://discord.com/developers/docs/resources/channel#followed-channel-object
export type FollowedChannelObject = {
    /** source channel id */
    channel_id: Snowflake;
    /** created target webhook id */
    webhook_id: Snowflake;
};

// https://discord.com/developers/docs/resources/guild#guild-preview-object
export type GuildPreviewObject = {
    /** guild id */
    id: Snowflake;
    /** guild name (2-100 characters) */
    name: string;
    /** icon hash */
    icon?: string;
    /** splash hash */
    splash?: string;
    /** discovery splash hash */
    discovery_splash?: string;
    /** custom guild emojis */
    emojis: EmojiObject[];
    /** enabled guild features */
    features: GuildFeature[];
    /** approximate number of members in this guild */
    approximate_member_count: number;
    /** approximate number of online members in this guild */
    approximate_presence_count: number;
    /** the description for the guild */
    description?: string;
    /** custom guild stickers */
    stickers: StickerObject[];
};

// https://discord.com/developers/docs/resources/guild#ban-object
export type BanObject = {
    /** the reason for the ban */
    reason?: string;
    /** the banned user= */
    user: UserObject;
};

// https://discord.com/developers/docs/resources/voice#voice-region-object
export type VoiceRegionObject = {
    /** unique ID for the region */
    id: string;
    /** name of the region */
    name: string;
    /** true for a single server that is closest to the current user's client */
    optimal: boolean;
    /** whether this is a deprecated voice region (avoid switching to these) */
    deprecated: boolean;
    /** whether this is a custom voice region (used for events/etc) */
    custom: boolean;
};

// https://discord.com/developers/docs/resources/guild#guild-widget-settings-object
export type GuildWidgetSettingsObject = {
    /** whether the widget is enabled */
    enabled?: boolean;
    /** the widget channel id */
    channel_id?: Snowflake;
};

// https://discord.com/developers/docs/resources/guild#guild-widget-object
export type GuildWidgetObject = {
    /** guild id */
    id: Snowflake;
    /** guild name (2-100 characters) */
    name: string;
    /** instant invite for the guilds specified widget invite channel */
    instant_invite?: string;
    /** voice and stage channels which are accessible by @everyone */
    channels: ChannelObject[];
    /** special widget user objects that includes users presence (Limit 100) */
    members: UserObject[];
    /** number of online members in this guild */
    presence_count: number;
};

// https://discord.com/developers/docs/resources/guild#guild-onboarding-object-prompt-option-structure
export type PromptOptionObject = {
    /** ID of the prompt option */
    id?: Snowflake;
    /** IDs for channels a member is added to when the option is selected */
    channel_ids: Snowflake[];
    /** IDs for roles assigned to a member when the option is selected */
    role_ids: Snowflake[];
    /** Emoji of the option (see below) */
    emoji: EmojiObject | null;
    /** Emoji ID of the option (see below) */
    emoji_id?: Snowflake;
    /** Emoji name of the option (see below) */
    emoji_name?: string;
    /** Whether the emoji is animated (see below) */
    emoji_animated?: boolean;
    /** Title of the option */
    title?: string;
    /** Description of the option */
    description?: string;
};

// https://discord.com/developers/docs/resources/guild#guild-onboarding-object-onboarding-prompt-structure
export type OnboardingPromptObject = {
    /** ID of the prompt */
    id: Snowflake | null;
    /** Type of prompt */
    type?: PromptTypes;
    /** Options available within the prompt */
    options: PromptOptionObject[];
    /** Title of the prompt */
    title?: string;
    /** Indicates whether users are limited to selecting one option for the prompt */
    single_select?: boolean;
    /** Indicates whether the prompt is required before a user completes the onboarding flow */
    required?: boolean;
    /** Indicates whether the prompt is present in the onboarding flow. If false, the prompt will only appear in the Channels & Roles tab */
    in_onboarding?: boolean;
};

// https://discord.com/developers/docs/resources/guild#guild-onboarding-object
export type GuildOnboardingObject = {
    /** ID of the guild this onboarding is part of */
    guild_id: Snowflake;
    /** Prompts shown during onboarding and in customize community */
    prompts: OnboardingPromptObject[];
    /** Channel IDs that members get opted into automatically */
    default_channel_ids: Snowflake[];
    /** Whether onboarding is enabled in the guild */
    enabled: boolean;
    /** Current mode of onboarding */
    mode: OnboardingMode;
};

// https://discord.com/developers/docs/resources/guild-scheduled-event#guild-scheduled-event-user-object
export type GuildScheduledEventUserObject = {
    /** the scheduled event id which the user subscribed to */
    guild_scheduled_event_id: Snowflake;
    /** user which subscribed to an event */
    user: UserObject;
    /** guild member data for this user for the guild which this event belongs to, if any */
    member?: GuildMemberObject;
};

// https://discord.com/developers/docs/resources/guild-template#guild-template-object
export type GuildTemplateObject = {
    /** the template code (unique ID) */
    code: string;
    /** template name */
    name: string;
    /** the description for the template */
    description?: string;
    /** number of times this template has been used */
    usage_count: number;
    /** the ID of the user who created the template */
    creator_id: Snowflake;
    /** the user who created the template */
    creator: UserObject;
    /** when this template was created */
    created_at: string;
    /** when this template was last synced to the source guild */
    updated_at: string;
    /** the ID of the guild this template is based on */
    source_guild_id: Snowflake;
    /** the guild snapshot this template contains */
    serialized_source_guild: GuildObject;
    /** whether the template has unsynced changes */
    is_dirty?: boolean;
};

// https://discord.com/developers/docs/resources/sticker#sticker-pack-object
export type StickerPackObject = {
    /** id of the sticker pack */
    id: Snowflake;
    /** the stickers in the pack */
    stickers: StickerObject[];
    /** name of the sticker pack */
    name: string;
    /** id of the pack's SKU */
    sku_id: Snowflake;
    /** id of a sticker in the pack which is shown as the pack's icon */
    cover_sticker_id?: Snowflake;
    /** description of the sticker pack */
    description: string;
    /** id of the sticker pack's banner image */
    banner_asset_id?: Snowflake;
};

// https://discord.com/developers/docs/resources/guild#integration-application-object
export type IntegrationApplicationObject = {
    /** the id of the app */
    id: Snowflake;
    /** the name of the app */
    name: string;
    /** the icon hash of the app */
    icon?: string;
    /** the description of the app */
    description: string;
    /** the bot associated with this application */
    bot?: UserObject;
};

// https://discord.com/developers/docs/resources/user#connection-object
export type ConnectionObject = {
    /** id of the connection account */
    id: string;
    /** the username of the connection account */
    name: string;
    /** the service of this connection */
    type: ConnectionObjectServices;
    /** whether the connection is revoked */
    revoked?: boolean;
    /** an array of partial server integrations */
    integrations?: IntegrationObject[];
    /** whether the connection is verified */
    verified: boolean;
    /** whether friend sync is enabled for this connection */
    friend_sync: boolean;
    /** whether activities related to this connection will be shown in presence updates */
    show_Activity: boolean;
    /** whether this connection has a corresponding third party OAuth2 token */
    two_way_link: boolean;
    /** visibility of this connection */
    visibility: ConnectionVisibilityTypes;
};

// https://discord.com/developers/docs/resources/user#application-role-connection-object
export type ApplicationRoleConnectionObject = {
    /** the vanity name of the platform a bot has connected (max 50 characters) */
    platform_name?: string;
    /** the username on the platform a bot has connected (max 100 characters) */
    platform_username?: string;
    /** object mapping application role connection metadata keys to their string-ified value (max 100 characters) for the user on the platform a bot has connected */
    metadata: ApplicationRoleConnectionMetadataObject;
};

// https://discord.com/developers/docs/topics/gateway#session-start-limit-object
export type SessionStartLimitObject = {
    /** Total number of session starts the current user is allowed */
    total: number;
    /** Remaining number of session starts the current user is allowed */
    remaining: number;
    /** Number of milliseconds after which the limit resets */
    reset_after: number;
    /** Number of identify requests allowed per 5 seconds */
    max_concurrency: number;
};

// https://discord.com/developers/docs/resources/channel#allowed-mentions-object
export type AllowedMentionObject = {
    /** An array of allowed mention types to parse from the content. */
    parse?: AllowedMentionTypes[];
    /** Array of role_ids to mention (Max size of 100) */
    users?: string[];
    /** Array of user_ids to mention (Max size of 100) */
    roles?: string[];
    /** For replies, whether to mention the author of the message being replied to (default false) */
    replied_user?: boolean;
};

// https://discord.com/developers/docs/resources/channel#start-thread-in-forum-or-media-channel-forum-and-media-thread-message-params-object
export type ForumAndMediaThreadMessageObject = {
    /** Message contents (up to 2000 characters) */
    content?: string;
    /** Up to 10 rich embeds (up to 6000 characters) */
    embeds?: EmbedObject[];
    /** Allowed mentions for the message */
    allowed_mentions?: AllowedMentionObject;
    /** Components to include with the message */
    components?: ComponentObjects[];
    /** IDs of up to 3 stickers in the server to send in the message */
    sticker_ids?: Snowflake[];
    /** Attachment objects with filename and description. See Uploading Files */
    attachments?: AttachmentObject[];
    /** Message flags combined as a bitfield (only SUPPRESS_EMBEDS and SUPPRESS_NOTIFICATIONS can be set) */
    flags?: number;
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-interaction-callback-data-structure
export type InteractionCallbackAutocompleteObject = {
    /** autocomplete choices (max of 25 choices) */
    choices?: ApplicationCommandOptionChoiceObject[];
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-interaction-callback-data-structure
export type InteractionCallbackModalObject = {
    /** Developer-defined identifier for the modal, max 100 characters */
    custom_id?: string;
    /** Title of the popup modal, max 45 characters */
    title?: string;
    /** Between 1 and 5 (inclusive) components that make up the modal */
    components: ComponentObjects[];
};

// https://discord.com/developers/docs/interactions/receiving-and-responding#interaction-response-object-interaction-callback-type
export type InteractionResponseObject = {
    /** the type of response */
    type: InteractionCallbackType;
    /** an optional response message */
    data?: (Partial<MessageObject> | InteractionCallbackAutocompleteObject | InteractionCallbackModalObject);
};