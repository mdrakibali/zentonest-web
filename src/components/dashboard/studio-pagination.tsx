import { LinkButton } from "@/components/ui/button";

export function studioPage(value: string | string[] | undefined) {
  const page = Number(value);
  return Number.isSafeInteger(page) && page >= 1 && page <= 10_000 ? page : 1;
}

export function StudioPagination({
  path,
  page,
  more,
}: {
  path: string;
  page: number;
  more: boolean;
}) {
  if (page === 1 && !more) return null;
  return (
    <nav
      aria-label="Results pages"
      className="mt-4 flex flex-wrap items-center gap-3"
    >
      {page > 1 ? (
        <LinkButton
          variant="outline"
          size="sm"
          href={`${path}?page=${page - 1}`}
        >
          Previous
        </LinkButton>
      ) : null}
      <span className="text-sm text-muted-foreground">Page {page}</span>
      {more && page < 10_000 ? (
        <LinkButton
          variant="outline"
          size="sm"
          href={`${path}?page=${page + 1}`}
        >
          Next
        </LinkButton>
      ) : null}
    </nav>
  );
}
