export type Category = "Programming" | "Math" | "Science" | "Language" | "Business";
export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export type TutorSession = {
    id: number;
    subject: string;
    tutor: string;
    category: Category;
    day: Day;
    start_time: string;
    end_time: string;
    room: string;
    lat: number;
    lng: number;
    seats: number;
    color: string;
    description: string;
};

export type Booking = {
    id: number;
    user_id: number;
    session_id: number;
    student_id: number;
    topic: string;
    checked_in: boolean;
    created_at: string;
};
