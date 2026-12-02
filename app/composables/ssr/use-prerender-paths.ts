export const usePrerenderPaths = (paths: Record<string, string>) => {
  const { $$ } = useNuxtApp();
  prerenderRoutes(
    $$.reduce(
      paths,
      (res, path, loc) => {
        res.push(
          `/${[$$.trim(loc, "/"), $$.trim(path, "/")]
            .filter((item) => !$$.isEmpty($$.core.trim(item)))
            .join("/")}`,
        );
        return res;
      },
      <string[]>[],
    ),
  );
};
