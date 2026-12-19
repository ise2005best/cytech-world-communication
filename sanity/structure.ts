import type { StructureResolver } from "sanity/structure";
import { singletonTypes } from "./schemaTypes";

export const structure: StructureResolver = (S) => {
  const singletonItem = (typeName: string, title: string) =>
    S.listItem()
      .id(typeName)
      .title(title)
      .schemaType(typeName)
      .child(S.document().schemaType(typeName).documentId(typeName));

  const [settings, ...pages] = singletonTypes;

  return S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items(pages.map((t) => singletonItem(t.name, t.title ?? t.name))),
        ),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("catalogue").title("Equipment catalogues"),
      S.divider(),
      singletonItem(settings.name, settings.title ?? settings.name),
    ]);
};
