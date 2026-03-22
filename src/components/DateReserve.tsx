'use client'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider' ;
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs' ;
import { DatePicker } from '@mui/x-date-pickers' ;
import { useState } from 'react';
import { Dayjs } from 'dayjs';

export default function DateReserve({onDateChange} : {onDateChange:Function}) {
    const [ bookDate, setBookDate ] = useState<Dayjs|null>(null) ;

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker className='bg-white' value={bookDate} onChange={(value) => {setBookDate(value) ; onDateChange(value)}}/>
        </LocalizationProvider>
    ) ;
}