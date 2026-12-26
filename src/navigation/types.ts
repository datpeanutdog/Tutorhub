export type AppTabParamList = {
    SessionList: undefined;
    MyBookings: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Tabs: undefined;
    SessionDetails: { sessionId: number };
    BookSession: { sessionId: number };
};

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};
