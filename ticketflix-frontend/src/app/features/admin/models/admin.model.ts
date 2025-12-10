export interface Theater {
    id: number;
    name: string;
    location: string;
    city: string;
    totalScreens: number;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Screen {
    id: number;
    screenNumber: number;
    name: string;
    totalSeats: number;
    screenType: string;
    theaterId: number;
    theaterName: string;
    theaterCity: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ShowRequest {
    movieId: number;
    screenId: number;
    showDate: string;
    showTime: string;
    basePrice: number;
    isActive?: boolean;
}

export interface DashboardStats {
    totalMovies: number;
    activeMovies: number;
    totalShows: number;
    activeShows: number;
}
