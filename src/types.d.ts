declare module '*.png' {
  const value: import('react-native').ImageSourcePropType;
  export default value;
}

declare module '*.jpg' {
  const value: import('react-native').ImageSourcePropType;
  export default value;
}


export type HomeTabParamList = {
  Home: undefined;
};

export type RootStackParamList = {
  HomeTabs: undefined;
  AttendeesList: { eventId: string };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  document: string;
  checkedInAt: string | null;
}