export interface Fact {
    readonly value: string;
    readonly label: string;
}

export interface Profile {
    readonly name: string;
    readonly role: string;
    readonly strength: string;
    readonly domains: string;
    readonly facts: readonly Fact[];
}

export const PROFILE: Profile = {
    name: 'Nguyen Hong Quan',
    role: 'a fullstack developer at FPT Software',
    strength: 'the screens people work in and the services behind them',
    domains: 'healthcare, marketplaces, pharmacies and retail',
    facts: [
        {
            value: '5+ years',
            label: 'building products professionally',
        },
        {
            value: '100,000+',
            label: 'active users on Carz',
        },
        {
            value: '500+ stores',
            label: 'selling with Buymed POS',
        },
        {
            value: 'Best of 2025',
            label: 'performance award, FPT Software',
        },
    ],
};
