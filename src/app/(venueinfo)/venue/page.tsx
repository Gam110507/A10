import CardPanel from "@/components/CardPanel"
import getVenues from "@/libs/getVenues"
import VenueCatalog from "@/components/VenueCatalog";

export default function Venue() {
    const venues = getVenues() ;
    return (
        <main className="text-center p-5">
            <VenueCatalog venuesJson={venues}/>
        </main>
    )
}