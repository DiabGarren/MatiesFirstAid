export interface User {
    firstName: string;
    lastName: string;
    studentNumber: string;
    email: string;
    password: string;
    level: number;
    work: Work[] | [];
}

export interface Work {
    date: string;
    sport: string;
    startTime: string;
    endTime: string;
}