import type {Route, TabKey} from '../types';

export type Navigate = (route: Route) => void;
export type GoBack = () => void;
export type SwitchTab = (tab: TabKey) => void;

export type ScreenProps = {
  navigate: Navigate;
  goBack: GoBack;
  switchTab: SwitchTab;
  openPass: () => void;
};
