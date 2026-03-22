'use client'
import { useAppSelector, AppDispatch } from "@/redux/store"
import { useDispatch } from "react-redux"
import { removeBooking } from "@/redux/features/bookSlice"

export default function ReservationCart() {
    const bookItems = useAppSelector( (state)=>state.bookSlice.bookItems )
    const dispatch = useDispatch<AppDispatch>() ;
    if(bookItems.length === 0) {
        return (
            <div className="text-center mt-10">No Venue Booking</div>
        );
    }

    return (
        <>
        {
            bookItems.map((bookItem)=>(
                <div className="bg-slate-200 rounded px-5 mx-5 py-2 my-2" key={bookItem.venue}>
                    <div className="text-xl">Name-Lastname: {bookItem.nameLastname}</div>
                    <div className="text-sm">Contact-Number: {bookItem.tel}</div>
                    <div className="text-sm">Venue: {bookItem.venue}</div>
                    <div className="text-md">Book-Date: {bookItem.bookDate}</div>
                    <button className="block rounded-md bg-sky-600 hover:bg-indigo-600 px-3 py-2 text-white shadow-sm" onClick={()=>dispatch(removeBooking(bookItem))}>Remove Booking</button>
                </div>
            ))
        }
        </>
    )
}