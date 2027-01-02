export interface Duty {
    readonly title: string;
    readonly detail: string;
}

export interface Highlight {
    readonly value: string;
    readonly label: string;
}

export interface Job {
    readonly company: string;
    readonly period: string;
    readonly role: string;
    readonly summary: string;
    readonly highlight?: Highlight;
    readonly duties: readonly Duty[];
    readonly tools: readonly string[];
}

export const JOBS: readonly Job[] = [
    {
        company: 'FPT Software',
        period: 'Aug 2025 to now',
        role: 'Backend developer',
        summary:
            'I build the core services of a healthcare testing system, and the plumbing that keeps them quick and consistent when many people work at once.',
        highlight: {
            value: 'Best of 2025',
            label: 'Named Best Performance of the Year, for delivery and reliability',
        },
        duties: [
            {
                title: 'Testing workflow',
                detail: 'APIs for consultation, order creation, sample collection and physician examination.',
            },
            {
                title: 'Architecture',
                detail: 'NestJS services on clean architecture and domain-driven design.',
            },
            {
                title: 'Speed and safety',
                detail: 'Redis caching and distributed locks that reduce direct database access.',
            },
            {
                title: 'Events and search',
                detail: 'Kafka for status changes and notifications, Elasticsearch for orders and patients.',
            },
        ],
        tools: ['NestJS', 'PostgreSQL', 'MongoDB', 'Redis', 'Kafka', 'Elasticsearch'],
    },
    {
        company: 'Liberty Technology',
        period: 'Mar to Aug 2025',
        role: 'Fullstack developer',
        summary:
            'Two products side by side: an HR management system and the Carz vehicle marketplace.',
        highlight: { value: '100,000+', label: 'active users on the marketplace' },
        duties: [
            {
                title: 'Carz',
                detail: 'Listings, search filters, booking and live chat, on Next.js and NestJS.',
            },
            {
                title: 'HR system',
                detail: 'Employee records, leave tracking and performance reviews.',
            },
            { title: 'Access', detail: 'Sign-in flows and role-based permissions.' },
            {
                title: 'Quality',
                detail: 'Code reviews, unit tests and one consistent ShadcnUI component set.',
            },
        ],
        tools: ['Next.js', 'NestJS', 'Socket.IO', 'RabbitMQ', 'ShadcnUI'],
    },
    {
        company: 'Buymed',
        period: 'Mar 2023 to Oct 2024',
        role: 'Frontend developer',
        summary:
            'The tools a pharmacy supply company runs on, from the warehouse floor to the shop counter and the online store.',
        highlight: { value: '500+', label: 'stores sell through the point of sale I helped build' },
        duties: [
            {
                title: 'Circa ERP',
                detail: 'Sales, purchasing and reporting screens in React and Ant Design.',
            },
            {
                title: 'Thuocsi',
                detail: 'The online store in Next.js, with payments, subscriptions and live notifications.',
            },
            {
                title: 'Point of sale',
                detail: 'Promotions, receipts and stock, built by a team of two.',
            },
            {
                title: 'Warehouse',
                detail: 'Barcode scanning and real-time stock, fast even with large tables.',
            },
        ],
        tools: ['Next.js', 'React', 'SolidJS', 'React Query', 'Zustand', 'Storybook'],
    },
    {
        company: 'Kingfood Mart',
        period: 'Feb 2022 to Feb 2023',
        role: 'Frontend and backend developer',
        summary: 'Where I started writing services as well as screens, for a grocery retailer.',
        highlight: {
            value: '2 databases',
            label: 'MongoDB for flexible data, MySQL for relational data',
        },
        duties: [
            { title: 'Services', detail: 'Node.js backends on MongoDB and Redis.' },
            {
                title: 'Split storage',
                detail: 'Each type of data moved to the database that suits it.',
            },
            { title: 'Product search', detail: 'Elasticsearch behind the product listings.' },
            { title: 'Screens', detail: 'Features in React, shipped and kept stable.' },
        ],
        tools: ['Node.js', 'Express', 'React', 'MongoDB', 'MySQL', 'Elasticsearch'],
    },
    {
        company: 'Long Van Solutions',
        period: 'Mar to Oct 2021',
        role: 'Frontend developer',
        summary: 'My first professional role, on outsourced projects for different clients.',
        duties: [
            {
                title: 'Admin dashboard',
                detail: 'Management screens for an e-commerce platform, in React.',
            },
            {
                title: 'Client websites',
                detail: 'Updates and maintenance across several sites.',
            },
        ],
        tools: ['React', 'Redux Saga', 'Material UI', 'Bootstrap'],
    },
];
