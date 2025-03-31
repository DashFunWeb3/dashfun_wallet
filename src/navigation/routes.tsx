import { ComponentType, JSX } from "react";
import RechargePage from "../pages/RechargePage";
import RechargeResultPage from "../pages/ResultPage";

export interface AppRoute {
  id: string;
  path: string;
  Component: ComponentType;
  title?: string;
  icon?: JSX.Element;
  allowYScroll?: boolean;
  subRoutes?: AppRoute[]
}

export const routes: AppRoute[] = [
  { id: "result", path: "/recharge/result/:result", Component: RechargeResultPage, allowYScroll: true },
  { id: "order", path: "/recharge/:orderId", Component: RechargePage, allowYScroll: true },
  // { id: "testing", path: "/testing", Component: TestingPage, allowYScroll: true, back: "close" },
  // { id: "game", path: "/game", Component: GameWrapper, back: "close", allowYScroll: false },
  // { id: "", path: "/init-data", Component: InitDataPage, title: "Init Data" },
  // { id: "", path: "/theme-params", Component: ThemeParamsPage, title: "Theme Params" },
  // { id: "", path: "/launch-params", Component: LaunchParamsPage, title: "Launch Params", },
  // { id: "", path: "/game-center-old", Component: MainPage, allowYScroll: true, back: "close" },
  // { id: "entry", path: "/entry/:channel/:to", Component: EntryPage, allowYScroll: true, back: "close" },

  // {
  //   id: "gamecenter", path: "/game-center", Component: GameCenterPage, allowYScroll: false, back: "nop",
  //   subRoutes: [
  //     { id: "gamecenter-main", path: "main", Component: GameCenter_MainPage, allowYScroll: true, back: "close", title: "Main", icon: <Cpu absoluteStrokeWidth /> },
  //     { id: "gamecenter-games", path: "games", Component: GameCenter_GamesPage, allowYScroll: true, back: "/game-center/main", title: "Games", icon: <Gamepad2 absoluteStrokeWidth /> },
  //     { id: "gamecenter-tasks", path: "tasks", Component: GameCenter_TaskPage, allowYScroll: true, back: "/game-center/main", title: "Tasks", icon: <Gift absoluteStrokeWidth /> },
  //     { id: "gamecenter-friends", path: "friends", Component: GameCenter_FriendsPage, allowYScroll: true, back: "/game-center/main", title: "Friends", icon: <Users absoluteStrokeWidth /> },
  //     { id: "gamecenter-tops", path: "tops", Component: GameCenter_TopPage, allowYScroll: true, back: "/game-center/main", title: "Top", icon: <Trophy absoluteStrokeWidth /> },
  //     { id: "gamecenter-search", path: "search", Component: GameCenter_SearchPage, allowYScroll: true, back: "/game-center/games" },
  //     { id: "gamecenter-profile", path: "profile", Component: GameCenter_Profile, allowYScroll: true, back: "/game-center/main" },
  //   ]
  // },
]