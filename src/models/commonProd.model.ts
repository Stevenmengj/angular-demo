
export interface prodInfo {
    id: number;
    image: string;
    path?: string;
    title: string;
    price: number;
    category?: string;
    rating?: {
        rate: number,
        count: number
    }
}