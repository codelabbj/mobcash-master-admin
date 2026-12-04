import {
    Users,
    Network,
    Phone,
    Award as IdCard,
    Bell,
    Gift,
    ArrowLeftRight,
    Settings,
    LayoutDashboard,
    Wallet,
    Layers,
    Bot,
    Ticket,
    Megaphone,
    CreditCard,
    LucideIcon,
    HandCoins,
    Bitcoin,
    Coins,
    Ban,
    PiggyBank,
    Target,
    Smartphone,
} from "lucide-react"

import { CONFIG } from "./config"

export type NavFeature = keyof typeof CONFIG.FEATURES | null

export interface NavItem {
    href: string
    label: string
    icon: LucideIcon
    feature: NavFeature
    /** Affiché seulement si le backend l'active (ex. MOBCASH_TEL_ENABLED=true dans son .env). */
    backendFeature?: "MOBCASH_TELS"
}

export const navItems: NavItem[] = [
    { href: "/dashboard", label: "Tableau de Bord", icon: LayoutDashboard, feature: null },
    { href: "/dashboard/users", label: "Utilisateurs", icon: Users, feature: "USERS" },
    { href: "/dashboard/user-credits", label: "Crediter fraud", icon: HandCoins, feature: null },
    { href: "/dashboard/cancellation-debt-blacklist", label: "Liste noire", icon: Ban, feature: "CANCELLATION_DEBT_BLACKLIST" },
    { href: "/dashboard/bot-users", label: "Utilisateurs Bot", icon: Users, feature: "BOT_USERS" },
    { href: "/dashboard/networks", label: "Réseaux", icon: Network, feature: "NETWORKS" },
    { href: "/dashboard/telephones", label: "Téléphones", icon: Phone, feature: "TELEPHONES" },
    { href: "/dashboard/user-app-ids", label: "IDs Utilisateur", icon: IdCard, feature: "USER_APP_IDS" },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell, feature: "NOTIFICATIONS" },
    { href: "/dashboard/notification_sender", label: "Expéditeur de Notifications", icon: Bell, feature: "NOTIFICATIONS" },
    { href: "/dashboard/bonuses", label: "Bonus", icon: Gift, feature: "BONUSES" },
    { href: "/dashboard/coupons", label: "Coupons", icon: Ticket, feature: "COUPONS" },
    { href: "/dashboard/advertisements", label: "Publicités", icon: Megaphone, feature: "ADVERTISEMENTS" },
    { href: "/dashboard/transactions", label: "Transactions", icon: ArrowLeftRight, feature: "TRANSACTIONS" },
    { href: "/dashboard/recharges", label: "Recharges", icon: CreditCard, feature: "RECHARGES" },
    { href: "/dashboard/bot-transactions", label: "Transactions Bot", icon: Bot, feature: "BOT_TRANSACTIONS" },
    { href: "/dashboard/platforms", label: "Plateformes", icon: Layers, feature: "PLATFORMS" },
    { href: "/dashboard/mobcash-tels", label: "Téléphones Mobcash", icon: Smartphone, feature: null, backendFeature: "MOBCASH_TELS" },
    { href: "/dashboard/deposits", label: "Caisses", icon: Wallet, feature: "DEPOSITS" },
    { href: "/dashboard/my-solde", label: "My Solde", icon: PiggyBank, feature: "MY_SOLDE" },
    { href: "/dashboard/predictions", label: "Pronostics", icon: Target, feature: "PREDICTIONS" },
    { href: "/dashboard/crypto", label: "Cryptomonnaies", icon: Bitcoin, feature: "CRYPTO" },
    { href: "/dashboard/crypto-network", label: "Réseaux Crypto", icon: Coins, feature: "CRYPTO_NETWORKS" },
    { href: "/dashboard/crypto-transactions", label: "Transactions Crypto", icon: ArrowLeftRight, feature: "CRYPTO_TRANSACTIONS" },
    { href: "/dashboard/settings", label: "Paramètres", icon: Settings, feature: "SETTINGS" },
]
