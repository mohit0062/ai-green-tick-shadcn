import Link from "next/link";
import { ArrowRightIcon, DatabaseBackupIcon, FileTextIcon, FilesIcon, ImagePlusIcon, InboxIcon, Link2Icon, MessageSquareIcon, PencilLineIcon } from "lucide-react";
import { requirePageSession } from "@/lib/server/page";
import { listSectionsAdmin } from "@/lib/server/content";
import { countUnread } from "@/lib/server/forms/store";
import { listBackups } from "@/lib/server/backup/service";
import { summarizePages } from "@/lib/admin/pages";
import { When } from "@/components/admin/when";
import { PageHeader } from "@/components/admin/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default async function Dashboard() {
  const s = await requirePageSession();
  const can = (p: string) => s.user.permissions.has(p);
  const isSuper = can("backups.manage") && s.user.roleKey === "super_admin";
  const sections = can("content.read") ? await listSectionsAdmin() : [];
  const drafts = sections.filter((x) => x.hasDraft);
  const pages = summarizePages(sections);
  const pageCount = pages.length;
  const unread = can("forms.read") ? countUnread() : 0;
  const lastBackup = isSuper ? listBackups().find((b) => !b.preRestore) : undefined;

  const stats = [
    can("forms.read") && {
      key: "messages",
      label: "New messages",
      value: String(unread),
      note: unread ? "Waiting for you to read" : "Nothing new right now",
      icon: MessageSquareIcon,
      href: "/admin/forms",
      link: "Open messages",
    },
    can("content.read") && {
      key: "drafts",
      label: "Drafts waiting",
      value: String(drafts.length),
      note: drafts.length ? "Saved, but visitors do not see them yet" : "Everything saved is live",
      icon: PencilLineIcon,
      href: "/admin/content",
      link: "Open page text",
    },
    can("content.read") && {
      key: "pages",
      label: "Pages you can edit",
      value: String(pageCount),
      note: `${sections.length} ${sections.length === 1 ? "section" : "sections"} in total`,
      icon: FilesIcon,
      href: "/admin/pages",
      link: "See all pages",
    },
    isSuper && {
      key: "backup",
      label: "Last backup",
      value: lastBackup ? <When iso={lastBackup.createdAt} /> : "None yet",
      note: lastBackup ? "A copy of your site content" : "Make one before big changes",
      icon: DatabaseBackupIcon,
      href: "/admin/backups",
      link: lastBackup ? "Open backups" : "Make a backup",
    },
  ].filter(Boolean) as { key: string; label: string; value: React.ReactNode; note: string; icon: typeof FilesIcon; href: string; link: string }[];

  const tiles = [
    can("content.read") && { href: "/admin/content", icon: FileTextIcon, title: "Change page words", text: "Home, pricing, about and more." },
    can("forms.read") && { href: "/admin/forms", icon: InboxIcon, title: "Read messages", text: "New leads from your forms.", count: unread },
    can("media.read") && { href: "/admin/media", icon: ImagePlusIcon, title: "Add a picture", text: "Upload once, use anywhere." },
    can("menus.manage") && { href: "/admin/menus", icon: Link2Icon, title: "Edit menus", text: "Top bar and footer links." },
  ].filter(Boolean) as { href: string; icon: typeof FileTextIcon; title: string; text: string; count?: number }[];

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={`Hi ${s.user.name}`} description="This is your home screen. See what needs you, then pick a job." />

      {stats.length > 0 && (
        <section aria-label="At a glance" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((st) => (
            <Card key={st.key}>
              <CardHeader>
                <CardDescription>{st.label}</CardDescription>
                <CardTitle className="text-2xl font-semibold tabular-nums">{st.value}</CardTitle>
                <CardAction>
                  <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <st.icon className="size-4" />
                  </span>
                </CardAction>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{st.note}</CardContent>
              <CardFooter className="bg-transparent pt-0">
                <Button nativeButton={false} variant="link" className="h-auto p-0" render={<Link href={st.href} />}>
                  {st.link}
                  <ArrowRightIcon data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
      )}

      {pages.length > 0 && (
        <section aria-labelledby="your-pages" className="flex flex-col gap-3">
          <h2 id="your-pages" className="m-0 font-heading text-base font-semibold text-foreground">
            Your website pages
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pages.map((p) => (
              <Card key={p.slug}>
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{p.sections === 1 ? "1 section" : `${p.sections} sections`}</CardDescription>
                  {p.drafts > 0 && (
                    <CardAction>
                      <Badge variant="outline">{p.drafts === 1 ? "1 draft" : `${p.drafts} drafts`}</Badge>
                    </CardAction>
                  )}
                </CardHeader>
                <CardContent className="flex flex-col gap-1 text-sm text-muted-foreground">
                  <span>{p.drafts === 0 ? "No drafts waiting" : `${p.drafts} ${p.drafts === 1 ? "draft" : "drafts"} waiting to go live`}</span>
                  <span>{p.lastPublished ? <>Last published <When iso={p.lastPublished} /></> : "Nothing published yet"}</span>
                </CardContent>
                <CardFooter className="bg-transparent pt-0">
                  <Button nativeButton={false} className="w-full sm:w-auto" render={<Link href={`/admin/content?page=${p.slug}`} />}>
                    Edit this page
                    <ArrowRightIcon data-icon="inline-end" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      )}

      {tiles.length > 0 && (
        <section aria-labelledby="jobs" className="flex flex-col gap-3">
          <h2 id="jobs" className="m-0 font-heading text-base font-semibold text-foreground">
            What do you want to do?
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {tiles.map((t, i) => (
              <Link key={t.href} href={t.href} className="group rounded-xl no-underline outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <Card className={i === 0 ? "h-full bg-primary text-primary-foreground transition-colors group-hover:bg-primary/90" : "h-full transition-colors group-hover:bg-muted"}>
                  <CardHeader>
                    <span className="mb-2 flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <t.icon className="size-4" />
                    </span>
                    <CardTitle className={i === 0 ? "text-primary-foreground" : "text-foreground"}>{t.title}</CardTitle>
                    <CardDescription className={i === 0 ? "text-primary-foreground/80" : undefined}>{t.text}</CardDescription>
                    {t.count ? (
                      <CardAction>
                        <Badge variant="secondary" className="bg-accent text-accent-foreground">
                          {t.count} new
                        </Badge>
                      </CardAction>
                    ) : null}
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      )}

      {can("content.read") && (
        <Card>
          <CardHeader>
            <CardTitle>Waiting to go live</CardTitle>
            <CardDescription>Drafts you saved. Visitors do not see them until you publish.</CardDescription>
            {drafts.length > 0 && (
              <CardAction>
                <Badge variant="secondary">{drafts.length === 1 ? "1 draft" : `${drafts.length} drafts`}</Badge>
              </CardAction>
            )}
          </CardHeader>
          <CardContent>
            {drafts.length === 0 ? (
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <PencilLineIcon />
                  </EmptyMedia>
                  <EmptyTitle>Nothing is waiting to go live.</EmptyTitle>
                  <EmptyDescription>When you save a draft, it shows up here until you publish it.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button nativeButton={false} render={<Link href="/admin/content" />}>Change page words</Button>
                </EmptyContent>
              </Empty>
            ) : (
              <>
                <div className="hidden md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Section</TableHead>
                        <TableHead>Page</TableHead>
                        <TableHead>Saved</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">
                          <span className="sr-only">Action</span>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {drafts.map((d) => (
                        <TableRow key={d.key}>
                          <TableCell className="font-medium text-foreground">{d.label}</TableCell>
                          <TableCell>{d.page}</TableCell>
                          <TableCell>
                            <When iso={d.draftUpdatedAt} />
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">Draft</Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button nativeButton={false} variant="outline" render={<Link href={`/admin/content/${d.key}`} />}>
                              Continue
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <ul className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
                  {drafts.map((d) => (
                    <li key={d.key}>
                      <Card size="sm" className="ring-1">
                        <CardHeader>
                          <CardTitle>{d.label}</CardTitle>
                          <CardDescription>
                            {d.page}. Saved <When iso={d.draftUpdatedAt} />
                          </CardDescription>
                          <CardAction>
                            <Badge variant="outline">Draft</Badge>
                          </CardAction>
                        </CardHeader>
                        <CardContent>
                          <Button nativeButton={false} variant="outline" className="w-full" render={<Link href={`/admin/content/${d.key}`} />}>
                            Continue
                          </Button>
                        </CardContent>
                      </Card>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
