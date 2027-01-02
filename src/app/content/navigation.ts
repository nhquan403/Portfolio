export interface NavItem {
    readonly id: string;
    readonly label: string;
    readonly onPhone: boolean;
}

export const NAVIGATION: readonly NavItem[] = [
    { id: 'top', label: 'Quan', onPhone: true },
    { id: 'work', label: 'Work', onPhone: true },
    { id: 'experience', label: 'Experience', onPhone: false },
    { id: 'skills', label: 'Skills', onPhone: false },
    { id: 'certificates', label: 'Certificates', onPhone: false },
    { id: 'contact', label: 'Contact', onPhone: true },
];
