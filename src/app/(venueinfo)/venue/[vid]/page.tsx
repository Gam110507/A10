import Image from "next/image";
import getVenue from "@/libs/getVenue";
export default async function VenueDetailPage({params} : {params : Promise<{vid:string}>}) {
    const {vid} = await params ;
    const venueDatail = await getVenue(vid) ;

    //  const mockVenueRepo = new Map() ;
    //  mockVenueRepo.set("001",{venueName:"The Bloom Pavilion", imgSrc:"/img/bloom.jpg"}) ;
    //  mockVenueRepo.set("002",{venueName:"Spark Space", imgSrc:"/img/sparkspace.jpg"}) ;
    //  mockVenueRepo.set("003",{venueName:"The Grand Table", imgSrc:"/img/grandtable.jpg"}) ;
    return (
        <main className="text-center p-5">
            <h1 className="text-xl font-semibold">{venueDatail.data.name}</h1>
            <div className="flex flex-row my-5">
                <Image src={venueDatail.data.picture} alt={venueDatail.data.name} width={0} height={0} sizes="100vw" className="w-[30%] rounded-lg"/>
                <div className="text-md ml-5 text-left">
                    <div className="text-md ml-5">Name: {venueDatail.data.name}</div>
                    <div className="text-md ml-5">Address: {venueDatail.data.address}</div>
                    <div className="text-md ml-5">District: {venueDatail.data.district}</div>
                    <div className="text-md ml-5">Postal Code: {venueDatail.data.postalcode}</div>
                    <div className="text-md ml-5">Tel: {venueDatail.data.tel}</div>
                    <div className="text-md ml-5">Daily Rate: {venueDatail.data.dailyrate}</div>
                </div>
            </div>
        </main>
    )
}

// export async function generateStaticParams() {
//     return [{vid:'001'}, {vid:'002'}, {vid:'003'}] ;
// }