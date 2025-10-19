// Autoconverted from https://github.com/Anti-Raid/templating-types/blob/master/discord-luau-corrections/restTypes.luau
import * as typesext from "./typesext";
import * as objects from "./apitypes";

// [[ Base ]] --

export type Response<DATA> = DATA;
export type Request<DATA> = DATA;

/** An attachment in a message */
export type CreateMessageAttachment = {
    /** The filename of the attachment */
    filename: string;
    /** The description (if any) of the attachment */
    description?: string;
    /** The content of the attachment */
    content: number[];
};

// [[ Requests ]] --

// https://discord.com/developers/docs/interactions/receiving-and-responding#create-interaction-response
export type CreateInteractionRequest = Request<objects.InteractionResponseObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#edit-original-interaction-response
export type EditOriginalInteractionRequest = Request<Partial<objects.MessageObject>>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#create-followup-message
export type CreateFollowupMessageRequest = Request<Partial<objects.MessageObject>>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#edit-followup-message
export type EditFollowupMessageRequest = Request<Partial<objects.MessageObject>>;

// https://discord.com/developers/docs/resources/auto-moderation#create-auto-moderation-rule
export type CreateAutoModerationRuleRequest = Request<{
    /** the rule name */
    name: string;
    /** the event type */
    event_type: objects.AutomoderationRuleEventType;
    /** the trigger type */
    trigger_type: objects.AutomoderationRuleTriggerType;
    /** the trigger metadata */
    trigger_metadata?: objects.AutomoderationRuleTriggerMetadataObject;
    /** the actions which will execute when the rule is triggered */
    actions: objects.AutomoderationActionObject[];
    /** whether the rule is enabled (False by default) */
    enabled?: boolean;
    /** the role ids that should not be affected by the rule (Maximum of 20) */
    exempt_roles?: objects.Snowflake[];
    /** the channel ids that should not be affected by the rule (Maximum of 50) */
    exempt_channels?: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/auto-moderation#modify-auto-moderation-rule
export type ModifyAutoModerationRuleRequest = Request<{
    /** the rule name */
    name: string;
    /** the event type */
    event_type: objects.AutomoderationRuleEventType;
    /** the trigger metadata */
    trigger_metadata?: objects.AutomoderationRuleTriggerMetadataObject;
    /** the actions which will execute when the rule is triggered */
    actions: objects.AutomoderationActionObject[];
    /** whether the rule is enabled (False by default) */
    enabled?: boolean;
    /** the role ids that should not be affected by the rule (Maximum of 20) */
    exempt_roles?: objects.Snowflake[];
    /** the channel ids that should not be affected by the rule (Maximum of 50) */
    exempt_channels?: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/application#edit-current-application
export type EditCurrentApplicationRequest = Request<{
    /** Default custom authorization URL for the app, if enabled */
    custom_install_url: string;
    /** Description of the app */
    description: string;
    /** Role connection verification URL for the app */
    role_connections_verification_url: string;
    /** Settings for the app's default in-app authorization link, if enabled */
    install_params: objects.InstallParamsObject;
    /** In preview. Default scopes and permissions for each supported installation context. Value for each key is an integration type configuration object */
    integration_types_config: Record<objects.IntegrationType, unknown>;
    /** App's public flags */
    flags: number;
    /** Icon for the app */
    icon?: string;
    /** Default rich presence invite cover image for the app */
    cover_image?: string;
    /** Interactions endpoint URL for the app */
    interactions_endpoint_url: string;
    /** List of tags describing the content and functionality of the app (max of 20 characters per tag). Max of 5 tags. */
    tags: string[];
}>;

// https://discord.com/developers/docs/resources/channel#modify-channel
export type ModifyChannelRequest = Request<{
    /** 1-100 character channel name */
    name?: string;
    /** the type of channel; only conversion between text and announcement is supported and only in guilds with the "NEWS" feature */
    type?: objects.ChannelType;
    /** (if a group DM, the base64 encoded icon for the group DM) */
    icon?: string;
    /** the position of the channel in the left-hand listing (channels with the same position are sorted by id) */
    position?: number;
    /** 0-1024 character channel topic (0-4096 characters for GUILD_FORUM and GUILD_MEDIA channels) */
    topic?: string;
    /** whether the channel is nsfw */
    nsfw?: boolean;
    /** amount of seconds a user has to wait before sending another message (0-21600); bots, as well as users with the permission manage_messages or manage_channel, are unaffected */
    rate_limit_per_user?: number;
    /** the bitrate (in bits) of the voice or stage channel; min 8000 */
    bitrate?: number;
    /** the user limit of the voice or stage channel, max 99 for voice channels and 10,000 for stage channels (0 refers to no limit) */
    user_limit?: number;
    /** channel or category-specific permissions */
    permission_overwrites?: objects.OverwriteObject[];
    /** id of the new parent category for a channel */
    parent_id?: objects.Snowflake;
    /** channel voice region id, automatic when set to null */
    rtc_region?: string;
    /** the camera video quality mode of the voice channel */
    video_quality_mode?: objects.VideoQualityMode;
    /** the default duration that the clients use (not the API) for newly created threads in the channel, in minutes, to automatically archive the thread after recent activity */
    default_auto_archive_duration?: number;
    /** channel flags combined as a bitfield. Currently only REQUIRE_TAG (1 << 4) is supported by GUILD_FORUM and GUILD_MEDIA channels. HIDE_MEDIA_DOWNLOAD_OPTIONS (1 << 15) is supported only by GUILD_MEDIA channels */
    flags?: number;
    /** the set of tags that can be used in a GUILD_FORUM or a GUILD_MEDIA channel; limited to 20 */
    available_tags?: objects.ForumTagObject[];
    /** the emoji to show in the add reaction button on a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
    default_reaction_emoji?: objects.DefaultReactionObject;
    /** the initial rate_limit_per_user to set on newly created threads in a channel. this field is copied to the thread at creation time and does not live update. */
    default_thread_rate_limit_per_user?: number;
    /** the default sort order type used to order posts in GUILD_FORUM and GUILD_MEDIA channels */
    default_sort_order?: objects.SortOrderType;
    /** the default forum layout type used to display posts in GUILD_FORUM channels */
    default_forum_layout?: objects.ForumLayoutType;
    /** whether the thread is archived */
    archived?: boolean;
    /** the thread will stop showing in the channel list after auto_archive_duration minutes of inactivity, can be set to: 60, 1440, 4320, 10080 */
    auto_archive_duration?: number;
    /** whether the thread is locked; when a thread is locked, only users with MANAGE_THREADS can unarchive it */
    locked?: boolean;
    /** whether non-moderators can add other non-moderators to a thread; only available on private threads */
    invitable?: boolean;
    /** the IDs of the set of tags that have been applied to a thread in a GUILD_FORUM or a GUILD_MEDIA channel; limited to 5 */
    applied_tags?: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/channel#create-message
export type CreateMessageRequest = Request<{
    /** Message contents (up to 2000 characters) */
    content?: string;
    /** Can be used to verify a message was sent (up to 25 characters). Value will appear in the Message Create event. */
    nonce?: string | number;
    /** true if this is a TTS message */
    tts?: boolean;
    /** Up to 10 rich embeds (up to 6000 characters) */
    embeds?: objects.EmbedObject[];
    /** Allowed mentions for the message */
    allowed_mentions?: objects.AllowedMentionObject;
    /** Include to make your message a reply or a forward */
    message_reference?: objects.MessageReferenceObject;
    /** Components to include with the message */
    components?: objects.ComponentObjects[];
    /** IDs of up to 3 stickers in the server to send in the message */
    sticker_ids?: objects.Snowflake[];
    // files: { },
    // payload_json: string,
    /** Attachment objects with filename and description. See Uploading Files */
    attachments?: CreateMessageAttachment[];
    /** Message flags combined as a bitfield (only SUPPRESS_EMBEDS and SUPPRESS_NOTIFICATIONS can be set) */
    flags?: number;
    /** If true and nonce is present, it will be checked for uniqueness in the past few minutes. If another message was created by the same author with the same nonce, that message will be returned and no new message will be created. */
    enforce_nonce?: boolean;
    /** The discord poll object */
    poll?: objects.PollObject;
}>;

// https://discord.com/developers/docs/resources/channel#edit-message
export type EditMessageRequest = Request<{
    /** Message contents (up to 2000 characters) */
    content?: string;
    /** Up to 10 rich embeds (up to 6000 characters) */
    embeds?: objects.EmbedObject[];
    /** Allowed mentions for the message */
    allowed_mentions?: objects.AllowedMentionObject[];
    /** Components to include with the message */
    components?: objects.ComponentObjects[];
    // files: { },
    // payload_json: string,
    /** Attachment objects with filename and description. See Uploading Files */
    attachments?: CreateMessageAttachment[];
    /** Message flags combined as a bitfield (only SUPPRESS_EMBEDS and SUPPRESS_NOTIFICATIONS can be set) */
    flags?: number;
}>;

// https://discord.com/developers/docs/resources/channel#create-channel-invite
export type CreateChannelInviteRequest = Request<{
    /** duration of invite in seconds before expiry, or 0 for never. between 0 and 604800 (7 days) */
    max_age?: number;
    /** max number of uses or 0 for unlimited. between 0 and 100 */
    max_uses?: number;
    /** whether this invite only grants temporary membership */
    temporary?: boolean;
    /** if true, don't try to reuse a similar invite (useful for creating many unique one time use invites) */
    unique?: boolean;
    /** the type of target for this voice channel invite */
    target_type?: objects.InviteTargetTypes;
    /** the id of the user whose stream to display for this invite, required if target_type is 1, the user must be streaming in the channel */
    target_user_id?: objects.Snowflake;
    /** the id of the embedded application to open for this invite, required if target_type is 2, the application must have the EMBEDDED flag */
    target_application_id?: objects.Snowflake;
}>;

// https://discord.com/developers/docs/resources/channel#bulk-delete-messages
export type BulkDeleteMessagesRequest = Request<{
    messages: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/channel#follow-announcement-channel
export type FollowAnnouncementChannelRequest = Request<{
    /** id of target channel */
    webhook_channel_id: objects.Snowflake;
}>;

// https://discord.com/developers/docs/resources/channel#group-dm-add-recipient
export type GroupDMAddRecipientRequest = Request<{
    /** access token of a user that has granted your app the gdm.join scope */
    access_token: string;
    /** nickname of the user being added */
    nick: string;
}>;

// https://discord.com/developers/docs/resources/channel#start-thread-from-message
export type StartThreadFromMessageRequest = Request<{
    /** 1-100 character channel name */
    name: string;
    /** the thread will stop showing in the channel list after auto_archive_duration minutes of inactivity, can be set to: 60, 1440, 4320, 10080 */
    auto_archive_duration?: number;
    /** amount of seconds a user has to wait before sending another message (0-21600) */
    rate_limit_per_user?: number;
}>;

// https://discord.com/developers/docs/resources/channel#start-thread-without-message
export type StartThreadWithoutMessageRequest = Request<{
    /** 1-100 character channel name */
    name: string;
    /** the thread will stop showing in the channel list after auto_archive_duration minutes of inactivity, can be set to: 60, 1440, 4320, 10080 */
    auto_archive_duration?: number;
    /** the type of thread to create */
    type?: objects.ChannelType;
    /** whether non-moderators can add other non-moderators to a thread; only available when creating a private thread */
    invitable?: boolean;
    /** amount of seconds a user has to wait before sending another message (0-21600) */
    rate_limit_per_user?: number;
}>;

// https://discord.com/developers/docs/resources/channel#start-thread-in-forum-or-media-channel
export type StartThreadInForumOrMediaChannelRequest = Request<{
    /** 1-100 character channel name */
    name: string;
    /** the thread will stop showing in the channel list after auto_archive_duration minutes of inactivity, can be set to: 60, 1440, 4320, 10080 */
    auto_archive_duration?: number;
    /** amount of seconds a user has to wait before sending another message (0-21600) */
    rate_limit_per_user?: number;
    //files: { },
    // payload_json: string,
    /** the IDs of the set of tags that have been applied to a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
    applied_tags?: objects.Snowflake[];
    /** contents of the first message in the forum/media thread */
    message?: objects.ForumAndMediaThreadMessageObject;
}>;

// https://discord.com/developers/docs/resources/emoji#create-guild-emoji
export type CreateGuildEmojiRequest = Request<{
    /** name of the emoji */
    name: string;
    /** the 128x128 emoji image */
    image: string;
    /** roles allowed to use this emoji */
    roles: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/emoji#modify-guild-emoji
export type ModifyGuildEmojiRequest = Request<{
    /** name of the emoji */
    name: string;
    /** roles allowed to use this emoji */
    roles: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/guild#create-guild
export type CreateGuildRequest = Request<{
    /** name of the guild (2-100 characters) */
    name: string;
    /** voice region id (deprecated) */
    region?: string;
    /** base64 128x128 image for the guild icon */
    icon?: string;
    /** verification level */
    verification_level?: objects.VerificationLevel;
    /** default message notification level */
    default_message_notifications?: objects.DefaultMessageNotification;
    /** explicit content filter level */
    explicit_content_filter?: objects.ExplicitContentFilterLevel;
    /** new guild roles */
    roles?: objects.GuildRoleObject[];
    /** new guild's channels */
    channels?: objects.ChannelObject[];
    /** id for afk channel */
    afk_channel_id?: objects.Snowflake;
    /** afk timeout in seconds, can be set to: 60, 300, 900, 1800, 3600 */
    afk_timeout?: number;
    /** the id of the channel where guild notices such as welcome messages and boost events are posted */
    system_channel_id?: objects.Snowflake;
    /** system channel flags */
    system_channel_flags?: objects.SystemChannelFlags;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild
export type ModifyGuildRequest = Request<
    Partial<{
        /** guild name */
        name: string;
        /** verification level */
        verification_level?: objects.VerificationLevel;
        /** default message notification level */
        default_message_notifications?: objects.DefaultMessageNotification;
        /** explicit content filter level */
        explicit_content_filter?: objects.ExplicitContentFilterLevel;
        /** id for afk channel */
        afk_channel_id?: objects.Snowflake;
        /** afk timeout in seconds, can be set to: 60, 300, 900, 1800, 3600 */
        afk_timeout?: number;
        /** base64 1024x1024 png/jpeg/gif image for the guild icon (can be animated gif when the server has the ANIMATED_ICON feature) */
        icon?: string;
        /** user id to transfer guild ownership to (must be owner) */
        owner_id: objects.Snowflake;
        /** base64 16:9 png/jpeg image for the guild splash (when the server has the INVITE_SPLASH feature) */
        splash?: string;
        /** base64 16:9 png/jpeg image for the guild discovery splash (when the server has the DISCOVERABLE feature) */
        discovery_splash?: string;
        /** base64 16:9 png/jpeg image for the guild banner (when the server has the BANNER feature; can be animated gif when the server has the ANIMATED_BANNER feature) */
        banner?: string;
        /** the id of the channel where guild notices such as welcome messages and boost events are posted */
        system_channel_id?: objects.Snowflake;
        /** system channel flags */
        system_channel_flags?: objects.SystemChannelFlags;
        /** the id of the channel where Community guilds display rules and/or guidelines */
        rules_channel_id?: objects.Snowflake;
        /** the id of the channel where admins and moderators of Community guilds receive notices from Discord */
        public_updates_channel_id?: objects.Snowflake;
        /** the preferred locale of a Community guild used in server discovery and notices from Discord; defaults to "en-US" */
        preferred_locale?: objects.LanguageLocales;
        /** enabled guild features */
        features?: objects.GuildFeature[];
        /** the description for the guild */
        description?: string;
        /** whether the guild's boost progress bar should be enabled */
        premium_progress_bar_enabled?: boolean;
        /** the id of the channel where admins and moderators of Community guilds receive safety alerts from Discord */
        safety_alerts_channel_id?: objects.Snowflake;
    }>
>;

// https://discord.com/developers/docs/resources/guild#create-guild-channel
export type CreateGuildChannelRequest = Request<
    Partial<{
        /** channel name (1-100 characters) */
        name: string;
        /** the type of channel */
        type: objects.ChannelType;
        /** channel topic (0-1024 characters) */
        topic?: string;
        /** the bitrate (in bits) of the voice or stage channel; min 8000 */
        bitrate?: number;
        /** the user limit of the voice channel */
        user_limit?: number;
        /** amount of seconds a user has to wait before sending another message (0-21600); bots, as well as users with the permission manage_messages or manage_channel, are unaffected */
        rate_limit_per_user?: number;
        /** sorting position of the channel (channels with the same position are sorted by id) */
        position: number;
        /** the channel's permission overwrites */
        permission_overwrites: objects.OverwriteObject[];
        /** id of the parent category for a channel */
        parent_id?: objects.Snowflake;
        /** whether the channel is nsfw */
        nsfw?: boolean;
        /** channel voice region id of the voice or stage channel, automatic when set to null */
        rtc_region?: string;
        /** the camera video quality mode of the voice channel */
        video_quality_mode?: objects.VideoQualityMode;
        /** the default duration that the clients use (not the API) for newly created threads in the channel, in minutes, to automatically archive the thread after recent activity */
        default_auto_archive_duration?: number;
        /** emoji to show in the add reaction button on a thread in a GUILD_FORUM or a GUILD_MEDIA channel */
        default_reaction_emoji?: objects.EmojiObject;
        /** set of tags that can be used in a GUILD_FORUM or a GUILD_MEDIA channel */
        available_tags?: objects.ForumTagObject[];
        /** the default sort order type used to order posts in GUILD_FORUM and GUILD_MEDIA channels */
        default_sort_order?: objects.SortOrderType;
        /** the default forum layout view used to display posts in GUILD_FORUM channels */
        default_forum_layout?: objects.ForumLayoutType;
        /** the initial rate_limit_per_user to set on newly created threads in a channel. this field is copied to the thread at creation time and does not live update. */
        default_thread_rate_limit_per_user?: number;
    }>
>;

// https://discord.com/developers/docs/resources/guild#modify-guild-channel-positions
export type ModifyGuildChannelPositionsRequest = Request<
    {
        /** channel id */
        id: objects.Snowflake;
        /** sorting position of the channel (channels with the same position are sorted by id) */
        position?: number;
        /** syncs the permission overwrites with the new parent, if moving to a new category */
        lock_permissions?: boolean;
        /** the new parent ID for the channel that is moved */
        parent_id?: objects.Snowflake;
    }[]
>;

// https://discord.com/developers/docs/resources/guild#add-guild-member
export type AddGuildMemberRequest = Request<{
    /** an oauth2 access token granted with the guilds.join to the bot's application for the user you want to add to the guild */
    access_token: string;
    /** value to set user's nickname to */
    nick?: string;
    /** array of role ids the member is assigned */
    roles?: objects.Snowflake[];
    /** whether the user is muted in voice channels */
    mute?: boolean;
    /** whether the user is deafened in voice channels */
    deaf?: boolean;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-member
export type ModifyGuildMemberRequest = Request<{
    /** value to set user's nickname to */
    nick?: string;
    /** array of role ids the member is assigned */
    roles?: objects.Snowflake[];
    /** whether the user is muted in voice channels. Will throw a 400 error if the user is not in a voice channel */
    mute?: boolean;
    /** whether the user is deafened in voice channels. Will throw a 400 error if the user is not in a voice channel */
    deaf?: boolean;
    /** id of channel to move user to (if they are connected to voice) */
    channel_id?: objects.Snowflake | boolean;
    /** when the user's timeout will expire and the user will be able to communicate in the guild again (up to 28 days in the future), set to null to remove timeout. Will throw a 403 error if the user has the ADMINISTRATOR permission or is the owner of the guild */
    communication_disabled_until: typesext.MultiOption<string>;
    /** guild member flags */
    flags?: objects.GuildMemberFlags;
}>;

// https://discord.com/developers/docs/resources/guild#modify-current-member
export type ModifyCurrentMemberRequest = Request<{
    /** value to set user's nickname to */
    nick: string;
}>;

// https://discord.com/developers/docs/resources/guild#create-guild-ban
export type CreateGuildBanRequest = Request<{
    /** number of days to delete messages for (0-7) (deprecated) */
    delete_message_days?: number;
    /** number of seconds to delete messages for, between 0 and 604800 (7 days) */
    delete_message_seconds?: number;
}>;

// https://discord.com/developers/docs/resources/guild#bulk-guild-ban
export type BulkGuildBanRequest = Request<{
    /** list of user ids to ban (max 200) */
    user_ids: objects.Snowflake[];
    /** number of seconds to delete messages for, between 0 and 604800 (7 days) */
    delete_message_seconds?: number;
}>;

// https://discord.com/developers/docs/resources/guild#create-guild-role
export type CreateGuildRoleRequest = Request<{
    /** name of the role, max 100 characters */
    name?: string;
    /** bitwise value of the enabled/disabled permissions */
    permissions?: string;
    /** RGB color value */
    color?: number;
    /** whether the role should be displayed separately in the sidebar */
    hoist?: boolean;
    /** the role's icon image (if the guild has the ROLE_ICONS feature) */
    icon?: string;
    /** the role's unicode emoji as a standard emoji (if the guild has the ROLE_ICONS feature) */
    unicode_emoji?: string;
    /** whether the role should be mentionable */
    mentionable?: boolean;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-role-positions
export type ModifyGuildRolePositionsRequest = Request<{
    /** the target role id */
    id: objects.Snowflake;
    /** sorting position of the role (roles with the same position are sorted by id) */
    position: number;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-role
export type ModifyGuildRoleRequest = Request<{
    /** name of the role, max 100 characters */
    name?: string;
    /** bitwise value of the enabled/disabled permissions */
    permissions?: string;
    /** RGB color value */
    color?: number;
    /** whether the role should be displayed separately in the sidebar */
    hoist?: boolean;
    /** the role's icon image (if the guild has the ROLE_ICONS feature) */
    icon?: string;
    /** the role's unicode emoji as a standard emoji (if the guild has the ROLE_ICONS feature) */
    unicode_emoji?: string;
    /** whether the role should be mentionable */
    mentionable?: boolean;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-mfa-level
export type ModifyGuildMFALevelRequest = Request<{
    /** The updated MFA level */
    level: objects.MFALevel;
}>;

// https://discord.com/developers/docs/resources/guild#begin-guild-prune
export type BeginGuildPruneRequest = Request<{
    /** number of days to prune (1-30) */
    days: number;
    /** whether pruned is returned, discouraged for large guilds */
    compute_prune_count: boolean;
    /** role(s) to include */
    include_ruoles: objects.Snowflake[];
    /** reason for the prune (deprecated) */
    reason?: string;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-welcome-screen
export type ModifyGuildWelcomeScreenRequest = Request<{
    /** whether the welcome screen is enabled */
    enabled?: boolean;
    /** channels linked in the welcome screen and their display options */
    welcome_channels: objects.WelcomeScreenChannelObject[];
    /** the server description to show in the welcome screen */
    description?: string;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-onboarding
export type ModifyGuildOnboardingRequest = Request<{
    /** Prompts shown during onboarding and in customize community */
    prompts?: objects.OnboardingPromptObject[];
    /** Channel IDs that members get opted into automatically */
    default_channel_ids?: objects.Snowflake[];
    /** Whether onboarding is enabled in the guild */
    enabled?: boolean;
    /** Current mode of onboarding */
    mode?: objects.OnboardingMode;
}>;

// https://discord.com/developers/docs/resources/guild#modify-current-user-voice-state
export type ModifyCurrentUserVoiceStateRequest = Request<{
    /** the id of the channel the user is currently in */
    channel_id?: objects.Snowflake;
    /** toggles the user's suppress state */
    suppress?: boolean;
    /** sets the user's request to speak */
    request_to_speak_timestamp?: string;
}>;

// https://discord.com/developers/docs/resources/guild#modify-user-voice-state
export type ModifyUserVoiceStateRequest = Request<{
    /** the id of the channel the user is currently in */
    channel_id?: objects.Snowflake;
    /** toggles the user's suppress state */
    suppress?: boolean;
}>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#create-guild-scheduled-event
export type CreateGuildScheduledEventRequest = Request<{
    /** the channel id of the scheduled event. */
    channel_id?: objects.Snowflake;
    /** the entity metadata of the scheduled event */
    entity_metadata: objects.GuildScheduledEventEntityMetadata;
    /** the name of the scheduled event */
    name: string;
    /** the privacy level of the scheduled event */
    privacy_level: objects.PrivacyLevel;
    /** the time to schedule the scheduled event */
    scheduled_start_time: string;
    /** the time when the scheduled event is scheduled to end */
    scheduled_end_time?: string;
    /** the description of the scheduled event */
    description?: string;
    /** the entity type of the scheduled event */
    entity_type: objects.GuildScheduledEventEntityType;
    /** the cover image of the scheduled event */
    image?: string;
}>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#modify-guild-scheduled-event
export type ModifyGuildScheduledEventRequest = Request<{
    /** the channel id of the scheduled event. */
    channel_id?: objects.Snowflake;
    /** the entity metadata of the scheduled event */
    entity_metadata: objects.GuildScheduledEventEntityMetadata;
    /** the name of the scheduled event */
    name: string;
    /** the privacy level of the scheduled event */
    privacy_level: objects.PrivacyLevel;
    /** the time to schedule the scheduled event */
    scheduled_start_time: string;
    /** the time when the scheduled event is scheduled to end */
    scheduled_end_time?: string;
    /** the description of the scheduled event */
    description?: string;
    /** the entity type of the scheduled event */
    entity_type: objects.GuildScheduledEventEntityType;
    /** the status of the scheduled event */
    status?: objects.GuildScheduledEventStatus;
    /** the cover image of the scheduled event */
    image?: string;
}>;

// https://discord.com/developers/docs/resources/guild-template#create-guild-from-guild-template
export type CreateGuildFromGuildTemplateRequest = Request<{
    /** name of the guild (2-100 characters) */
    name: string;
    /** base64 128x128 image for the guild icon */
    icon?: string;
}>;

// https://discord.com/developers/docs/resources/guild-template#create-guild-template
export type CreateGuildTemplateRequest = Request<{
    /** name of the template (1-100 characters) */
    name: string;
    /** description for the template (0-120 characters) */
    description?: string;
}>;

// https://discord.com/developers/docs/resources/guild-template#modify-guild-template
export type ModifyGuildTemplateRequest = Request<{
    /** name of the template (1-100 characters) */
    name?: string;
    /** description for the template (0-120 characters) */
    description?: string;
}>;

// https://discord.com/developers/docs/resources/stage-instance#create-stage-instance
export type CreateStageInstanceRequest = Request<{
    /** The id of the Stage channel */
    channel_id: objects.Snowflake;
    /** The topic of the Stage instance (1-120 characters) */
    topic: string;
    /** The privacy level of the Stage instance (default GUILD_ONLY) */
    privacy_level?: objects.PrivacyLevel;
    /** Notify @everyone that a Stage instance has started */
    send_start_notification?: boolean;
    /** The guild scheduled event associated with this Stage instance */
    guild_scheduled_event_id?: objects.Snowflake;
}>;

// https://discord.com/developers/docs/resources/stage-instance#modify-stage-instance
export type ModifyStageInstanceRequest = Request<{
    /** The topic of the Stage instance (1-120 characters) */
    topic: string;
    /** The privacy level of the Stage instance */
    privacy_level: objects.PrivacyLevel;
}>;

// https://discord.com/developers/docs/resources/sticker#create-guild-sticker
export type CreateGuildStickerRequest = Request<{
    /** name of the sticker (2-30 characters) */
    name: string;
    /** description of the sticker (empty or 2-100 characters) */
    description: string;
    /** autocomplete/suggestion tags for the sticker (max 200 characters) */
    tags: string[];
    /** the sticker file to upload, must be a PNG, APNG, GIF, or Lottie JSON file, max 512 KiB */
    file: string;
}>;

// https://discord.com/developers/docs/resources/sticker#modify-guild-sticker
export type ModifyGuildStickerRequest = Request<{
    /** name of the sticker (2-30 characters) */
    name: string;
    /** description of the sticker (2-100 characters) */
    description?: string;
    /** autocomplete/suggestion tags for the sticker (max 200 characters) */
    tags: string;
}>;

// https://discord.com/developers/docs/resources/user#modify-current-user
export type ModifyCurrentUserRequest = Request<{
    /** user's username, if changed may cause the user's discriminator to be randomized. */
    username: string;
    /** if passed, modifies the user's avatar */
    avatar?: string;
    /** if passed, modifies the user's banner */
    banner?: string;
}>;

// https://discord.com/developers/docs/resources/user#create-dm
export type CreateDMRequest = Request<{
    /** the recipient to open a DM channel with */
    recipient_id: objects.Snowflake;
}>;

// https://discord.com/developers/docs/resources/user#create-group-dm
export type CreateGroupDMRequest = Request<{
    /** access tokens of users that have granted your app the gdm.join scope */
    access_tokens: string[];
    /** a dictionary of user ids to their respective nicknames */
    nicks: Record<objects.Snowflake, string>;
}>;

// https://discord.com/developers/docs/resources/user#update-current-user-application-role-connection
export type UpdateCurrentUserApplicationRoleConnectionRequest = Request<{
    /** the vanity name of the platform a bot has connected (max 50 characters) */
    platform_name?: string;
    /** the username on the platform a bot has connected (max 100 characters) */
    platform_username?: string;
    /** object mapping application role connection metadata keys to their string-ified value (max 100 characters) for the user on the platform a bot has connected */
    metadata?: objects.ApplicationRoleConnectionMetadataObject;
}>;

// https://discord.com/developers/docs/resources/webhook#create-webhook
export type CreateWebhookRequest = Request<{
    /** name of the webhook (1-80 characters) */
    name: string;
    /** image for the default webhook avatar */
    avatar?: string;
}>;

// https://discord.com/developers/docs/resources/webhook#modify-webhook
export type ModifyWebhookRequest = Request<{
    name: string;
    avatar: string;
    channel_id: objects.Snowflake;
}>;

// https://discord.com/developers/docs/resources/webhook#execute-webhook
export type ExecuteWebhookRequest = Request<{
    /** the message contents (up to 2000 characters) */
    content: string;
    /** override the default username of the webhook */
    username: string;
    /** override the default avatar of the webhook */
    avatar_url: string;
    /** true if this is a TTS message */
    tts: boolean;
    /** embedded rich content */
    embeds: objects.EmbedObject[];
    /** allowed mentions for the message */
    allowed_mentions: objects.AllowedMentionObject;
    /** the components to include with the message */
    components: objects.ComponentObjects[];
    // files: { },
    // payload_json: string,
    /** attachment objects with filename and description */
    attachments: CreateMessageAttachment[];
    /** message flags combined as a bitfield (only SUPPRESS_EMBEDS and SUPPRESS_NOTIFICATIONS can be set can be set) */
    flags: number;
    /** name of thread to create (requires the webhook channel to be a forum or media channel) */
    thread_name: string;
    /** array of tag ids to apply to the thread (requires the webhook channel to be a forum or media channel) */
    applied_tags: objects.Snowflake[];
    /** discord poll */
    poll: objects.PollObject;
}>;

// https://discord.com/developers/docs/resources/webhook#execute-slackcompatible-webhook
export type ExecuteSlackCompatibleWebhookRequest = Request<{
    // lol i dont want to look into block kit.. please use execute webhook request
    // if that's not an option, feel free to contribute; https://api.slack.com/block-kit
}>;

// https://discord.com/developers/docs/resources/webhook#execute-githubcompatible-webhook
export type ExecuteGithubCompatibleWebhookRequest = Request<{
    // ok, likewise with the slack comment, feel free to contribute; https://docs.github.com/en/webhooks/webhook-events-and-payloads
}>;

// https://discord.com/developers/docs/resources/webhook#edit-webhook-message
export type EditWebhookMessageRequest = Request<{
    /** the message contents (up to 2000 characters) */
    content: string;
    /** embedded rich content */
    embeds: objects.EmbedObject[];
    /** allowed mentions for the message */
    allowed_mentions: objects.AllowedMentionObject;
    /** the components to include with the message */
    components: objects.ComponentObjects[];
    // files: { },
    // payload_json: string,
    /** attached files to keep and possible descriptions for new files */
    attachments: CreateMessageAttachment[];
    /** The discord poll object */
    poll?: objects.PollObject;
}>;

// https://discord.com/developers/docs/resources/channel#edit-channel-permissions
export type EditChannelPermissionsRequest = Request<{
    /** the bitwise value of all allowed permissions (default "0") */
    allow?: string;
    /** the bitwise value of all disallowed permissions (default "0") */
    deny?: string;
    /** 0 for a role or 1 for a member */
    type: number;
}>;

// https://discord.com/developers/docs/resources/guild#modify-guild-widget
export type ModifyGuildWidgetRequest = Request<objects.GuildWidgetSettingsObject>;

// https://discord.com/developers/docs/resources/channel#crosspost-message
export type CrosspostMessageRequest = Request<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/application-commands#create-global-application-command
export type CreateGlobalApplicationCommandRequest = Request<{
    /** Name of command, 1-32 characters */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<objects.LanguageLocales, string>;
    /** 1-100 character description for CHAT_INPUT commands */
    description?: string;
    /** Localization dictionary for the description field. Values follow the same restrictions as description */
    description_localizations?: Record<objects.LanguageLocales, string>;
    /** the parameters for the command, max of 25 */
    options?: objects.ApplicationCommandOptionObject[];
    /** Set of permissions represented as a bit set */
    default_member_permissions?: string;
    /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
    dm_permission?: boolean;
    /** Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild. Defaults to true */
    default_permission: boolean;
    /** Installation context(s) where the command is available */
    integration_types?: objects.IntegrationType[];
    /** Interaction context(s) where the command can be used */
    contexts?: objects.InteractionContextType[];
    /** Type of command, defaults 1 if not set */
    type?: objects.ApplicationCommandType;
    /** Indicates whether the command is age-restricted */
    nsfw?: boolean;
}>;

// https://discord.com/developers/docs/interactions/application-commands#edit-global-application-command
export type EditGlobalApplicationCommandRequest = Request<{
    /** Name of command, 1-32 characters */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<objects.LanguageLocales, string>;
    /** 1-100 character description for CHAT_INPUT commands */
    description?: string;
    /** Localization dictionary for the description field. Values follow the same restrictions as description */
    description_localizations?: Record<objects.LanguageLocales, string>;
    /** the parameters for the command, max of 25 */
    options?: objects.ApplicationCommandOptionObject[];
    /** Set of permissions represented as a bit set */
    default_member_permissions?: string;
    /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
    dm_permission?: boolean;
    /** Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild. Defaults to true */
    default_permission: boolean;
    /** Installation context(s) where the command is available */
    integration_types?: objects.IntegrationType[];
    /** Interaction context(s) where the command can be used */
    contexts?: objects.InteractionContextType[];
    /** Indicates whether the command is age-restricted */
    nsfw?: boolean;
}>;

// https://discord.com/developers/docs/interactions/application-commands#create-guild-application-command
export type CreateGuildApplicationCommandRequest = Request<{
    /** Name of command, 1-32 characters */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<objects.LanguageLocales, string>;
    /** 1-100 character description for CHAT_INPUT commands */
    description?: string;
    /** Localization dictionary for the description field. Values follow the same restrictions as description */
    description_localizations?: Record<objects.LanguageLocales, string>;
    /** the parameters for the command, max of 25 */
    options?: objects.ApplicationCommandOptionObject[];
    /** Set of permissions represented as a bit set */
    default_member_permissions?: string;
    /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
    dm_permission?: boolean;
    /** Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild. Defaults to true */
    default_permission: boolean;
    /** Installation context(s) where the command is available */
    integration_types?: objects.IntegrationType[];
    /** Interaction context(s) where the command can be used */
    contexts?: objects.InteractionContextType[];
    /** Type of command, defaults 1 if not set */
    type?: objects.ApplicationCommandType;
    /** Indicates whether the command is age-restricted */
    nsfw?: boolean;
    /** 1 = AppHandler, 2 = DiscordLaunchActivity */
    handler?: number;
}>;

// https://discord.com/developers/docs/interactions/application-commands#edit-guild-application-command
export type EditGuildApplicationCommandRequest = Request<{
    /** Name of command, 1-32 characters */
    name: string;
    /** Localization dictionary for the name field. Values follow the same restrictions as name */
    name_localizations?: Record<objects.LanguageLocales, string>;
    /** 1-100 character description for CHAT_INPUT commands */
    description?: string;
    /** Localization dictionary for the description field. Values follow the same restrictions as description */
    description_localizations?: Record<objects.LanguageLocales, string>;
    /** the parameters for the command, max of 25 */
    options?: objects.ApplicationCommandOptionObject[];
    /** Set of permissions represented as a bit set */
    default_member_permissions?: string;
    /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
    dm_permission?: boolean;
    /** Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild. Defaults to true */
    default_permission: boolean;
    /** Installation context(s) where the command is available */
    integration_types?: objects.IntegrationType[];
    /** Interaction context(s) where the command can be used */
    contexts?: objects.InteractionContextType[];
    /** Indicates whether the command is age-restricted */
    nsfw?: boolean;
}>;

// https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-global-application-commands
export type BulkOverwriteGlobalApplicationCommandsRequest = Request<objects.ApplicationCommandObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-guild-application-commands
export type BulkOverwriteGuildApplicationCommandsRequest = Request<
    {
        /** ID of the command, if known */
        id?: objects.Snowflake;
        /** Name of command, 1-32 characters */
        name: string;
        /** Localization dictionary for the name field. Values follow the same restrictions as name */
        name_localizations?: Record<objects.LanguageLocales, string>;
        /** 1-100 character description for CHAT_INPUT commands */
        description?: string;
        /** Localization dictionary for the description field. Values follow the same restrictions as description */
        description_localizations?: Record<objects.LanguageLocales, string>;
        /** the parameters for the command, max of 25 */
        options?: objects.ApplicationCommandOptionObject[];
        /** Set of permissions represented as a bit set */
        default_member_permissions?: string;
        /** Deprecated (use contexts instead); Indicates whether the command is available in DMs with the app, only for globally-scoped commands. By default, commands are visible. */
        dm_permission?: boolean;
        /** Replaced by default_member_permissions and will be deprecated in the future. Indicates whether the command is enabled by default when the app is added to a guild. Defaults to true */
        default_permission: boolean;
        /** Installation context(s) where the command is available */
        integration_types?: objects.IntegrationType[];
        /** Interaction context(s) where the command can be used */
        contexts?: objects.InteractionContextType[];
        /** Type of command, defaults 1 if not set */
        type?: objects.ApplicationCommandType;
        /** Indicates whether the command is age-restricted */
        nsfw?: boolean;
    }[]
>;

// https://discord.com/developers/docs/interactions/application-commands#edit-application-command-permissions
export type EditApplicationCommandPermissionsRequest = Request<{
    permissions: objects.GuildApplicationCommandPermissionObject[];
}>;

// [[ Responses ]] --

// https://discord.com/developers/docs/resources/voice#get-current-user-voice-state
export type GetCurrentUserVoiceStateResponse = Response<objects.VoiceStateObject>;

// https://discord.com/developers/docs/resources/voice#get-user-voice-state
export type GetUserVoiceStateResponse = Response<objects.VoiceStateObject>;

// https://discord.com/developers/docs/interactions/application-commands#get-global-application-commands
export type GetGlobalApplicationCommandsResponse = Response<objects.ApplicationCommandObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#create-global-application-command
export type CreateGlobalApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#get-global-application-command
export type GetGlobalApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#edit-global-application-command
export type EditGlobalApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#delete-global-application-command
export type DeleteGlobalApplicationCommandResponse = Response<null>;

// https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-global-application-commands
export type BulkOverwriteGlobalApplicationCommandsResponse = Response<objects.ApplicationCommandObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#get-guild-application-commands
export type GetGuildApplicationCommandsResponse = Response<objects.ApplicationCommandObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#create-guild-application-command
export type CreateGuildApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command
export type GetGuildApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#edit-guild-application-command
export type EditGuildApplicationCommandResponse = Response<objects.ApplicationCommandObject>;

// https://discord.com/developers/docs/interactions/application-commands#delete-guild-application-command
export type DeleteGuildApplicationCommandResponse = Response<null>;

// https://discord.com/developers/docs/interactions/application-commands#bulk-overwrite-guild-application-commands
export type BulkOverwriteGuildApplicationCommandsResponse = Response<objects.ApplicationCommandObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#get-guild-application-command-permissions
export type GetGuildApplicationCommandPermissionsResponse = Response<
    objects.GuildApplicationCommandPermissionsObject[]
>;

// https://discord.com/developers/docs/interactions/application-commands#get-application-command-permissions
export type GetApplicationCommandPermissionsResponse = Response<objects.GuildApplicationCommandPermissionsObject[]>;

// https://discord.com/developers/docs/interactions/application-commands#edit-application-command-permissions
export type EditApplicationCommandPermissionsResponse = Response<objects.GuildApplicationCommandPermissionsObject>;

// https://discord.com/developers/docs/resources/application#get-current-application
export type GetCurrentApplicationResponse = Response<objects.ApplicationObject[]>;

// https://discord.com/developers/docs/resources/application#edit-current-application
export type EditCurrentApplicationResponse = Response<objects.ApplicationObject[]>;

// https://discord.com/developers/docs/resources/application-role-connection-metadata#get-application-role-connection-metadata-records
export type GetApplicationRoleConnectionMetadataRecordsResponse = Response<
    objects.ApplicationRoleConnectionMetadataObject
>;

// https://discord.com/developers/docs/resources/application-role-connection-metadata#update-application-role-connection-metadata-records
export type UpdateApplicationRoleConnectionMetadataRecordsResponse = Response<
    objects.ApplicationRoleConnectionMetadataObject
>;

// https://discord.com/developers/docs/resources/audit-log#get-guild-audit-log
export type GetGuildAuditLogResponse = Response<objects.AuditLogObject>;

// https://discord.com/developers/docs/resources/auto-moderation#list-auto-moderation-rules-for-guild
export type ListAutoModerationRulesForGuildResponse = Response<objects.AutomoderationRuleObject[]>;

// https://discord.com/developers/docs/resources/auto-moderation#get-auto-moderation-rule
export type GetAutoModerationRuleResponse = Response<objects.AutomoderationRuleObject>;

// https://discord.com/developers/docs/resources/auto-moderation#create-auto-moderation-rule
export type CreateAutoModerationRuleResponse = Response<objects.AutomoderationRuleObject>;

// https://discord.com/developers/docs/resources/auto-moderation#modify-auto-moderation-rule
export type ModifyAutoModerationRuleResponse = Response<objects.AutomoderationRuleObject>;

// https://discord.com/developers/docs/resources/auto-moderation#delete-auto-moderation-rule
export type DeleteAutoModerationRuleResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#get-channel
export type GetChannelResponse = Response<objects.ChannelObject & { thread_member?: objects.ThreadMemberObject }>;

// https://discord.com/developers/docs/resources/channel#modify-channel
export type ModifyChannelResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/channel#deleteclose-channel
export type DeleteCloseChannelResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/channel#get-channel-messages
export type GetChannelMessagesResponse = Response<objects.MessageObject[]>;

// https://discord.com/developers/docs/resources/channel#get-channel-message
export type GetChannelMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/channel#create-message
export type CreateMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/channel#crosspost-message
export type CrosspostMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/channel#create-reaction
export type CreateReactionResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#delete-own-reaction
export type DeleteOwnReactionResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#delete-user-reaction
export type DeleteUserReactionResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#get-reactions
export type GetReactionsResponse = Response<objects.UserObject[]>;

// https://discord.com/developers/docs/resources/channel#delete-all-reactions
export type DeleteAllReactionsResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#delete-all-reactions-for-emoji
export type DeleteAllReactionsForEmojiResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#edit-message
export type EditMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/channel#delete-message
export type DeleteMessageResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#bulk-delete-messages
export type BulkDeleteMessageResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#edit-channel-permissions
export type EditChannelPermissionsResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#get-channel-invites
export type GetChannelInvitesResponse = Response<(objects.InviteObject & objects.InviteMetadataObject)[]>;

// https://discord.com/developers/docs/resources/channel#create-channel-invite
export type CreateChannelInviteResponse = Response<objects.InviteObject>;

// https://discord.com/developers/docs/resources/channel#delete-channel-permission
export type DeleteChannelPermissionResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#follow-announcement-channel
export type FollowAnnouncementChannelResponse = Response<objects.FollowedChannelObject>;

// https://discord.com/developers/docs/resources/channel#trigger-typing-indicator
export type TriggerTypingIndicatorResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#get-pinned-messages
export type GetPinnedMessagesResponse = Response<objects.MessageObject[]>;

// https://discord.com/developers/docs/resources/channel#pin-message
export type PinMessageResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#unpin-message
export type UnpinMessageResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#group-dm-add-recipient
export type GroupDMAddRecipientResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#group-dm-remove-recipient
export type GroupDMRemoveRecipientResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#start-thread-from-message
export type StartThreadFromMessageResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/channel#start-thread-without-message
export type StartThreadWithoutMessageResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/channel#start-thread-in-forum-or-media-channel
export type StartThreadInForumOrMediaChannelResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/channel#join-thread
export type JoinThreadResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#add-thread-member
export type AddThreadMemberResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#leave-thread
export type LeaveThreadResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#remove-thread-member
export type RemoveThreadMemberResponse = Response<null>;

// https://discord.com/developers/docs/resources/channel#get-thread-member
export type GetThreadMemberResponse = Response<objects.ThreadMemberObject>;

// https://discord.com/developers/docs/resources/channel#list-thread-members
export type ListThreadMembersResponse = Response<objects.ThreadMemberObject[]>;

// https://discord.com/developers/docs/resources/channel#list-public-archived-threads
export type ListPublicArchivedThreadsResponse = Response<{
    /** the public, archived threads */
    threads: objects.ChannelObject[];
    /** a thread member object for each returned thread the current user has joined */
    members: objects.ThreadMemberObject[];
    /** whether there are potentially additional threads that could be returned on a subsequent call */
    has_more: boolean;
}>;

// https://discord.com/developers/docs/resources/channel#list-private-archived-threads
export type ListPrivateArchivedThreadsResponse = Response<{
    /** the public, archived threads */
    threads: objects.ChannelObject[];
    /** a thread member object for each returned thread the current user has joined */
    members: objects.ThreadMemberObject[];
    /** whether there are potentially additional threads that could be returned on a subsequent call */
    has_more: boolean;
}>;

// https://discord.com/developers/docs/resources/channel#list-joined-private-archived-threads
export type ListJoinedPrivateArchivedThreadsResponse = Response<{
    /** the public, archived threads */
    threads: objects.ChannelObject[];
    /** a thread member object for each returned thread the current user has joined */
    members: objects.ThreadMemberObject[];
    /** whether there are potentially additional threads that could be returned on a subsequent call */
    has_more: boolean;
}>;

// https://discord.com/developers/docs/resources/emoji#list-guild-emojis
export type ListGuildEmojisResponse = Response<objects.EmojiObject[]>;

// https://discord.com/developers/docs/resources/emoji#get-guild-emoji
export type GetGuildEmojiResponse = Response<objects.EmojiObject>;

// https://discord.com/developers/docs/resources/emoji#create-guild-emoji
export type CreateGuildEmojiResponse = Response<objects.EmojiObject>;

// https://discord.com/developers/docs/resources/emoji#modify-guild-emoji
export type ModifyGuildEmojiResponse = Response<objects.EmojiObject>;

// https://discord.com/developers/docs/resources/emoji#delete-guild-emoji
export type DeleteGuildEmojiResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#create-guild
export type CreateGuildResponse = Response<objects.GuildObject>;

// https://discord.com/developers/docs/resources/guild#get-guild
export type GetGuildResponse = Response<objects.GuildObject>;

// https://discord.com/developers/docs/resources/guild#get-guild
export type GetGuildPreviewResponse = Response<objects.GuildPreviewObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild
export type ModifyGuildResponse = Response<objects.GuildObject>;

// https://discord.com/developers/docs/resources/guild#delete-guild
export type DeleteGuildResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#get-guild-channels
export type GetGuildChannelsResponse = Response<objects.ChannelObject[]>;

// https://discord.com/developers/docs/resources/guild#create-guild-channel
export type CreateGuildChannelResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-channel-positions
export type ModifyGuildChannelPositionsResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#list-active-guild-threads
export type ListActiveGuildThreadsResponse = Response<{
    /** the active threads */
    threads: objects.ChannelObject[];
    /** a thread member object for each returned thread the current user has joined */
    members: objects.ThreadMemberObject[];
}>;

// https://discord.com/developers/docs/resources/guild#get-guild-member
export type GetGuildMemberResponse = Response<objects.GuildMemberObject>;

// https://discord.com/developers/docs/resources/guild#list-guild-members
export type ListGuildMembersResponse = Response<objects.GuildMemberObject[]>;

// https://discord.com/developers/docs/resources/guild#search-guild-members
export type SearchGuildMembersResponse = Response<objects.GuildMemberObject[]>;

// https://discord.com/developers/docs/resources/guild#add-guild-member
export type AddGuildMemberResponse = Response<objects.GuildMemberObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-member
export type ModifyGuildMemberResponse = Response<objects.GuildMemberObject>;

// https://discord.com/developers/docs/resources/guild#modify-current-member
export type ModifyCurrentMemberResponse = Response<objects.GuildMemberObject>;

// https://discord.com/developers/docs/resources/guild#add-guild-member-role
export type AddGuildMemberRoleResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#remove-guild-member-role
export type RemoveGuildMemberRoleResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#remove-guild-member
export type RemoveGuildMemberResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#get-guild-bans
export type GetGuildBansResponse = Response<objects.BanObject[]>;

// https://discord.com/developers/docs/resources/guild#get-guild-ban
export type GetGuildBanResponse = Response<objects.BanObject>;

// https://discord.com/developers/docs/resources/guild#create-guild-ban
export type CreateGuildBanResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#remove-guild-ban
export type RemoveGuildBanResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#bulk-guild-ban
export type BulkGuildBanResponse = Response<{
    banned_users: objects.Snowflake[];
    failed_users: objects.Snowflake[];
}>;

// https://discord.com/developers/docs/resources/guild#get-guild-roles
export type GetGuildRolesResponse = Response<objects.GuildRoleObject[]>;

// https://discord.com/developers/docs/resources/guild#get-guild-roles
export type GetGuildRoleResponse = Response<objects.GuildRoleObject>;

// https://discord.com/developers/docs/resources/guild#create-guild-role
export type CreateGuildRoleResponse = Response<objects.GuildRoleObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-role-positions
export type ModifyGuildRolePositionsResponse = Response<objects.GuildRoleObject[]>;

// https://discord.com/developers/docs/resources/guild#modify-guild-role
export type ModifyGuildRoleResponse = Response<objects.GuildRoleObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-mfa-level
export type ModifyGuildMFALevelResponse = Response<unknown>;

// https://discord.com/developers/docs/resources/guild#delete-guild-role
export type DeleteGuildRoleResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#get-guild-prune-count
export type GetGuildPruneCountResponse = Response<{ pruned: number }>;

// https://discord.com/developers/docs/resources/guild#begin-guild-prune
export type BeginGuildPruneResponse = Response<{ pruned: number }>;

// https://discord.com/developers/docs/resources/guild#get-guild-voice-regions
export type GetGuildVoiceRegionsResponse = Response<objects.VoiceRegionObject[]>;

// https://discord.com/developers/docs/resources/guild#get-guild-invites
export type GetGuildInvitesResponse = Response<(objects.InviteObject & objects.InviteMetadataObject)[]>;

// https://discord.com/developers/docs/resources/guild#get-guild-integrations
export type GetGuildIntegrationsResponse = Response<objects.IntegrationObject[]>;

// https://discord.com/developers/docs/resources/guild#delete-guild-integration
export type DeleteGuildIntegrationResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#get-guild-widget-settings
export type GetGuildWidgetSettingsResponse = Response<objects.GuildWidgetSettingsObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-widget
export type ModifyGuildWidgetResponse = Response<objects.GuildWidgetSettingsObject>;

// https://discord.com/developers/docs/resources/guild#get-guild-widget
export type GetGuildWidgetResponse = Response<objects.GuildWidgetObject>;

// https://discord.com/developers/docs/resources/guild#get-guild-vanity-url
export type GetGuildVanityUrlResponse = Response<objects.GuildVanityUrl>;

// https://discord.com/developers/docs/resources/guild#get-guild-widget-image
export type GetGuildWidgetImageResponse = Response<string>;

// https://discord.com/developers/docs/resources/guild#get-guild-welcome-screen
export type GetGuildWelcomeScreenResponse = Response<objects.WelcomeScreenObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-welcome-screen
export type ModifyGuildWelcomeScreenResponse = Response<objects.WelcomeScreenObject>;

// https://discord.com/developers/docs/resources/guild#get-guild-onboarding
export type GetGuildOnboardingResponse = Response<objects.GuildOnboardingObject>;

// https://discord.com/developers/docs/resources/guild#modify-guild-onboarding
export type ModifyGuildOnboardingResponse = Response<objects.GuildOnboardingObject>;

// https://discord.com/developers/docs/resources/guild#modify-current-user-voice-state
export type ModifyCurrentUserVoiceStateResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild#modify-user-voice-state
export type ModifyUserVoiceStateResponse = Response<unknown>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#list-scheduled-events-for-guild
export type ListScheduledEventsForGuildResponse = Response<objects.GuildScheduledEventObject[]>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#create-guild-scheduled-event
export type CreateGuildScheduledEventResponse = Response<objects.GuildScheduledEventObject>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-event
export type GetGuildScheduledEventResponse = Response<objects.GuildScheduledEventObject>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#modify-guild-scheduled-event
export type ModifyGuildScheduledEventResponse = Response<objects.GuildScheduledEventObject>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#delete-guild-scheduled-event
export type DeleteGuildScheduledEventResponse = Response<null>;

// https://discord.com/developers/docs/resources/guild-scheduled-event#get-guild-scheduled-event-users
export type GetGuildScheduledEventUsersResponse = Response<objects.GuildScheduledEventUserObject[]>;

// https://discord.com/developers/docs/resources/guild-template#get-guild-template
export type GetGuildTemplateResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/guild-template#create-guild-from-guild-template
export type CreateGuildFromGuildTemplateResponse = Response<objects.GuildObject>;

// https://discord.com/developers/docs/resources/guild-template#get-guild-templates
export type GetGuildTemplatesResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/guild-template#create-guild-template
export type CreateGuildTemplateResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/guild-template#sync-guild-template
export type SyncGuildTemplateResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/guild-template#modify-guild-template
export type ModifyGuildTemplateResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/guild-template#delete-guild-template
export type DeleteGuildTemplateResponse = Response<objects.GuildTemplateObject>;

// https://discord.com/developers/docs/resources/invite#get-invite
export type GetInviteResponse = Response<objects.InviteObject>;

// https://discord.com/developers/docs/resources/invite#delete-invite
export type DeleteInviteResponse = Response<objects.InviteObject>;

// https://discord.com/developers/docs/resources/poll#get-answer-voters
export type GetAnswerVotersResponse = Response<objects.UserObject[]>;

// https://discord.com/developers/docs/resources/poll#end-poll
export type EndPollResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/stage-instance#create-stage-instance
export type CreateStageInstanceResponse = Response<objects.StageInstanceObject>;

// https://discord.com/developers/docs/resources/stage-instance#get-stage-instance
// discord-fixme: make a PR to declare what this API returns.
export type GetStageInstanceResponse = Response<objects.StageInstanceObject>;

// https://discord.com/developers/docs/resources/stage-instance#modify-stage-instance
export type ModifyStageInstanceResponse = Response<objects.StageInstanceObject>;

// https://discord.com/developers/docs/resources/stage-instance#delete-stage-instance
export type DeleteStageInstanceResponse = Response<null>;

// https://discord.com/developers/docs/resources/sticker#get-sticker
export type GetStickerResponse = Response<objects.StickerObject>;

// https://discord.com/developers/docs/resources/sticker#list-sticker-packs
export type ListStickerPacksResponse = Response<{
    /** array of sticker pack objects */
    sticker_packs: objects.StickerPackObject[];
}>;

// https://discord.com/developers/docs/resources/sticker#list-guild-stickers
export type ListGuildStickersResponse = Response<objects.StickerObject[]>;

// https://discord.com/developers/docs/resources/sticker#get-guild-sticker
export type GetGuildStickerResponse = Response<objects.StickerObject>;

// https://discord.com/developers/docs/resources/sticker#create-guild-sticker
export type CreateGuildStickerResponse = Response<objects.StickerObject>;

// https://discord.com/developers/docs/resources/sticker#modify-guild-sticker
export type ModifyGuildStickerResponse = Response<objects.StickerObject>;

// https://discord.com/developers/docs/resources/sticker#delete-guild-sticker
export type DeleteGuildStickerResponse = Response<null>;

// https://discord.com/developers/docs/resources/user#get-current-user
export type GetCurrentUserResponse = Response<objects.UserObject>;

// https://discord.com/developers/docs/resources/user#get-user
export type GetUserResponse = Response<objects.UserObject>;

// https://discord.com/developers/docs/resources/user#modify-current-user
export type ModifyCurrentUserResponse = Response<objects.UserObject>;

// https://discord.com/developers/docs/resources/user#get-current-user-guilds
export type GetCurrentUserGuildsResponse = Response<objects.GuildObject[]>;

// https://discord.com/developers/docs/resources/user#get-current-user-guild-member
export type GetCurrentUserGuildMemberResponse = Response<objects.GuildMemberObject>;

// https://discord.com/developers/docs/resources/user#leave-guild
export type LeaveGuildResponse = Response<null>;

// https://discord.com/developers/docs/resources/user#create-dm
export type CreateDMResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/user#create-group-dm
export type CreateGroupDMResponse = Response<objects.ChannelObject>;

// https://discord.com/developers/docs/resources/user#get-current-user-connections
export type GetCurrentUserConnectionResponse = Response<objects.ConnectionObject>;

// https://discord.com/developers/docs/resources/user#get-current-user-application-role-connection
export type GetCurrentUserApplicationRoleConnectionResponse = Response<objects.ApplicationRoleConnectionObject>;

// https://discord.com/developers/docs/resources/user#update-current-user-application-role-connection
export type UpdateCurrentUserApplicationRoleConnectionResponse = Response<objects.ApplicationRoleConnectionObject>;

// https://discord.com/developers/docs/resources/voice
export type ListVoiceRegionsResponse = Response<objects.VoiceRegionObject[]>;

// https://discord.com/developers/docs/resources/webhook#create-webhook
export type CreateWebhookResponse = Response<objects.WebhookObject>;

// https://discord.com/developers/docs/resources/webhook#get-channel-webhooks
export type GetChannelWebhooksResponse = Response<objects.WebhookObject[]>;

// https://discord.com/developers/docs/resources/webhook#get-guild-webhooks
export type GetGuildWebhooksResponse = Response<objects.WebhookObject[]>;

// https://discord.com/developers/docs/resources/webhook#get-webhook
export type GetWebhookResponse = Response<objects.WebhookObject>;

// https://discord.com/developers/docs/resources/webhook#get-webhook-with-token
export type GetWebhookWithTokenResponse = Response<objects.WebhookObject>;

// https://discord.com/developers/docs/resources/webhook#modify-webhook
export type ModifyWebhookResponse = Response<objects.WebhookObject>;

// https://discord.com/developers/docs/resources/webhook#modify-webhook-with-token
export type ModifyWebhookWithTokenResponse = Response<objects.WebhookObject>;

// https://discord.com/developers/docs/resources/webhook#delete-webhook
export type DeleteWebhookResponse = Response<null>;

// https://discord.com/developers/docs/resources/webhook#delete-webhook-with-token
export type DeleteWebhookWitHTokenResponse = Response<null>;

// https://discord.com/developers/docs/resources/webhook#execute-webhook
export type ExecuteWebhookResponse = Response<objects.MessageObject | null>;

// https://discord.com/developers/docs/resources/webhook#execute-slackcompatible-webhook
export type ExecuteSlackCompatibleWebhookResponse = Response<unknown>;

// https://discord.com/developers/docs/resources/webhook#execute-githubcompatible-webhook
export type ExecuteGitCompatibleWebhookResponse = Response<unknown>;

// https://discord.com/developers/docs/resources/webhook#get-webhook-message
export type GetWebhookMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/webhook#edit-webhook-message
export type EditWebhookMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/resources/webhook#delete-webhook-message
export type DeleteWebhookMessageResponse = Response<null>;

// https://discord.com/developers/docs/topics/gateway#get-gateway
export type GetGatewayResponse = Response<{
    /** WSS URL that can be used for connecting to the Gateway */
    url: string;
}>;

// https://discord.com/developers/docs/topics/gateway#get-gateway-bot
export type GetGatewayBotResponse = Response<{
    /** WSS URL that can be used for connecting to the Gateway */
    url: string;
    /** Recommended number of shards to use when connecting */
    shards: number;
    /** Information on the current session start limit */
    session_start_limit: objects.SessionStartLimitObject;
}>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#create-interaction-response
export type CreateInteractionResponse = Response<{
    resource: {
        message?: objects.MessageObject;
    };
}>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#get-original-interaction-response
export type GetOriginalInteractionResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#edit-original-interaction-response
export type EditOriginalInteractionResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#delete-original-interaction-response
export type DeleteOriginalInteractionResponse = Response<null>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#create-followup-message
export type CreateFollowupMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#get-followup-message
export type GetFollowupMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#edit-followup-message
export type EditFollowupMessageResponse = Response<objects.MessageObject>;

// https://discord.com/developers/docs/interactions/receiving-and-responding#delete-followup-message
export type DeleteFollowupMessageResponse = Response<null>;