export type Version = 6 | 7 | 8 | 9 | 10 | null | [number, number]
export type VoiceVersion = 1 | 3 | 4 | 5 | 8 | 'E2EE' | null
export type LinkableString = Status | [Status.PR | Status.InDev, string]

export const enum Status {
	Yes,
	No,
	Partial,
	InDev,
	PartialDev,
	PR,
}

export const versionColumns = [
	['apiVer', 'API Version'],
	['gwVer', 'Gateway Version'],
	['voiceVer', 'Voice Version'],
] as const

export const featureColumns = [
	['slashCommands', 'Slash Commands'],
	['buttons', 'Buttons'],
	['selectMenus', 'Select Menus'],
	['threads', 'Threads'],
	['guildStickers', 'Guild Stickers'],
	['contextMenus', 'Context Menus'],
	['autocomplete', 'Autocomplete'],
	['scheduledEvents', 'Scheduled Events'],
	['timeouts', 'Timeouts'],
	['modals', 'Modals'],
	['permsv2', 'Perms v2'],
	['automod', 'AutoMod'],
	['localization', 'Localization'],
	['forums', 'Forums'],
	['monetization', 'Monetization'],
	['userApps', 'User Apps'],
	['polls', 'Polls'],
	['forwarding', 'Forwarding'],
	['appEmoji', 'App Emoji'],
	['componentsV2', 'Components V2'],
] as const

export type Library = {
	name: string
	url: string
	language: string
	apiVer: Version
	gwVer: Version
	voiceVer: VoiceVersion
} & Record<(typeof featureColumns)[number][0], LinkableString>
