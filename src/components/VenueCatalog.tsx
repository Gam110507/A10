import Card from "./Card";
import Link from "next/link";

export default async function VenueCatalog({venuesJson} : {venuesJson:Promise<VenueJson>}) {
    const venueJsonReady = await venuesJson ;
    return(
        <div style={{margin:"20px", display:"flex", flexDirection:"row", flexWrap:"wrap", justifyContent:"space-around", alignContent:"space-around"}}>
        {
            venueJsonReady.data.map((venue:VenueItem)=> (
                <Link href={`venue/${venue.id}`} className="w-1/5">
                <Card venueName={venue.name} imgSrc={venue.picture}/>
                </Link>
            ))
            
        }
        </div>
    )
}