import {
  type RouteConfig,
  route,
  index,
} from "@react-router/dev/routes";

export default [
  index("../home/Home.tsx"),
  route("/weapon-info", "../weapon-info/weapon-info.tsx"),
  // pattern ^           ^ module file
] satisfies RouteConfig;
