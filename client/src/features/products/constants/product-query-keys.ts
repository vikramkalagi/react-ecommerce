export const productQueryKeys = {
  all: ["products"] as const,

  lists: () => [...productQueryKeys.all, "list"] as const,

  list: (params?: unknown) =>
    [...productQueryKeys.lists(), params] as const,

  detail: (id: string) =>
    [...productQueryKeys.all, "detail", id] as const,
};