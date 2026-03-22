"use client"

import BookingPage from "@/components/BookingPage";


export default function Booking() {

    return (
        <main className="flex flex-col p-[10px] items-center gap-1">
            <div className="text-xl font-semibold">Venue Booking</div>
            <BookingPage/>
        </main>
    ) ;
}