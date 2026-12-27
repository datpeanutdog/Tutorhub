import type { NavigatorScreenParams } from '@react-navigation/native';

export type AppTabParamList = {
    SessionList: undefined;
    MyBookings: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Tabs: NavigatorScreenParams<AppTabParamList> | undefined;
    SessionDetails: { sessionId: number };
    BookSession: { sessionId: number };
};

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};
