export type ChannelSponsor = {
    id: string;
    name: string;
    description: string;
    baseUrl: string;
    website: string;
    logo: string;
};

export const channelSponsors: ChannelSponsor[] = [
    { id: "apisub", name: "APISub", description: "全模态 AI 推理平台", baseUrl: "https://apisub.org", website: "https://apisub.org", logo: "/sponsors/apisub.png" },
];
