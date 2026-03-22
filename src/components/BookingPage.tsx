import DateReserve from '@/components/DateReserve';
import { addBooking } from '@/redux/features/bookSlice';
import { AppDispatch } from '@/redux/store';
import {TextField, Select, MenuItem} from '@mui/material' ;
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';

export default function BookingPage() {
    const dispatch = useDispatch<AppDispatch>() ;

    const [nameLastname, setNameLastname] = useState('') ;
    const [tel, setTel] = useState('') ;
    const [venue, setVenue] = useState('') ;
    const [bookDate, setBookDate] = useState<Dayjs|null>(null) ;

    const handleBooking = () => {
        if(nameLastname && tel && venue && bookDate) {
            const item:BookingItem = {
                nameLastname,
                tel,
                venue,
                bookDate : dayjs(bookDate).format("YYYY/MM/DD")
            }
            dispatch(addBooking(item)) ;
        }
    }
    
    return (
        <div className='w-[500px] h-[600px] p-10 bg-slate-100 rounded-lg flex flex-col border border-gray-500 gap-2'>
            <TextField name='Name-Lastname' label='Name-Lastname' value={nameLastname} onChange={(e)=>setNameLastname(e.target.value)} variant='standard' className='bg-white rounded'/>
            <TextField name='Contact-Number' label='Contact-Number' value={tel} onChange={(e)=> setTel(e.target.value)} variant='standard' className='bg-white rounded'/>
            <Select id='venue' variant='standard' value={venue} onChange={(e)=>setVenue(e.target.value as string)} className='bg-white rounded'>
                <MenuItem value='Bloom'>The Bloom Pavilion</MenuItem>
                <MenuItem value='Spark'>Spark Space</MenuItem>
                <MenuItem value='GrandTable'>The Grand Table</MenuItem>
            </Select>
            <DateReserve onDateChange={(value:Dayjs)=>{setBookDate(value)}}/>
            <button name='Book Venue' className='rounded-lg px-5 py-2 bg-sky-500 hover:bg-indigo-600 text-white' onClick={handleBooking}>Book Venue</button>
        </div>
    ) ;
}