import { Layout } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SettingsLayout } from "@/components/SettingsLayout";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const LoginPage = lazy(() => import("@/pages/LoginPage"));
const MailPage = lazy(() => import("@/pages/MailPage"));
const EmailDetailPage = lazy(() => import("@/pages/EmailDetailPage"));
const SettingsPage = lazy(() => import("@/pages/settings/SettingsPage"));
const SignaturePage = lazy(() => import("@/pages/settings/SignaturePage"));
const FiltersPage = lazy(() => import("@/pages/settings/FiltersPage"));
const NotificationsPage = lazy(
  () => import("@/pages/settings/NotificationsPage"),
);
const AISettingsPage = lazy(() => import("@/pages/settings/AISettingsPage"));
const VacationPage = lazy(() => import("@/pages/settings/VacationPage"));
const SecurityPage = lazy(() => import("@/pages/settings/SecurityPage"));
const AdminDashboardPage = lazy(
  () => import("@/pages/admin/AdminDashboardPage"),
);
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsersPage"));
const AdminGroupsPage = lazy(() => import("@/pages/admin/AdminGroupsPage"));
const AdminDomainsPage = lazy(() => import("@/pages/admin/AdminDomainsPage"));
const AdminAnalyticsPage = lazy(
  () => import("@/pages/admin/AdminAnalyticsPage"),
);
const AdminSettingsPage = lazy(() => import("@/pages/admin/AdminSettingsPage"));
const AdminAuditLogsPage = lazy(
  () => import("@/pages/admin/AdminAuditLogsPage"),
);
const AdminPasswordResetsPage = lazy(
  () => import("@/pages/admin/AdminPasswordResetsPage"),
);

const rootRoute = createRootRoute({ component: Outlet });

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <LoginPage />
    </Suspense>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/mail/$folder", params: { folder: "inbox" } });
  },
  component: () => null,
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "app-layout",
  component: () => (
    <ProtectedRoute>
      <Layout />
    </ProtectedRoute>
  ),
});

const mailFolderRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/mail/$folder",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <MailPage />
    </Suspense>
  ),
});

const mailEmailRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/mail/$folder/$emailId",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <EmailDetailPage />
    </Suspense>
  ),
});

// Settings layout wraps all settings routes with persistent sidebar
const settingsLayoutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  id: "settings-layout",
  component: SettingsLayout,
});

const settingsRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SettingsPage />
    </Suspense>
  ),
});

const settingsSignatureRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/signature",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SignaturePage />
    </Suspense>
  ),
});

const settingsFiltersRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/filters",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <FiltersPage />
    </Suspense>
  ),
});

const settingsNotificationsRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/notifications",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const settingsAiRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/ai",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AISettingsPage />
    </Suspense>
  ),
});

const settingsVacationRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/vacation",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <VacationPage />
    </Suspense>
  ),
});

const settingsSecurityRoute = createRoute({
  getParentRoute: () => settingsLayoutRoute,
  path: "/settings/security",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <SecurityPage />
    </Suspense>
  ),
});

// Admin routes
const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin-layout",
  component: () => (
    <ProtectedRoute adminOnly>
      <Layout />
    </ProtectedRoute>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminDashboardPage />
    </Suspense>
  ),
});

const adminUsersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/users",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminUsersPage />
    </Suspense>
  ),
});

const adminGroupsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/groups",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminGroupsPage />
    </Suspense>
  ),
});

const adminDomainsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/domains",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminDomainsPage />
    </Suspense>
  ),
});

const adminAnalyticsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/analytics",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminAnalyticsPage />
    </Suspense>
  ),
});

const adminSettingsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/settings",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminSettingsPage />
    </Suspense>
  ),
});

const adminAuditLogsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/audit-logs",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminAuditLogsPage />
    </Suspense>
  ),
});

const adminPasswordResetsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/password-resets",
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <AdminPasswordResetsPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  layoutRoute.addChildren([
    mailFolderRoute,
    mailEmailRoute,
    settingsLayoutRoute.addChildren([
      settingsRoute,
      settingsSignatureRoute,
      settingsFiltersRoute,
      settingsNotificationsRoute,
      settingsAiRoute,
      settingsVacationRoute,
      settingsSecurityRoute,
    ]),
  ]),
  adminLayoutRoute.addChildren([
    adminRoute,
    adminUsersRoute,
    adminGroupsRoute,
    adminDomainsRoute,
    adminAnalyticsRoute,
    adminSettingsRoute,
    adminAuditLogsRoute,
    adminPasswordResetsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </ThemeProvider>
  );
}
