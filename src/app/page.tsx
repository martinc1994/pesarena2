import Navbar from "@/components/Navbar";
import HeroPortada from "@/components/HeroPortada";
import LeaderboardSection from "@/components/LeaderboardSection";
import HowToQualifySection from "@/components/HowToQualifySection";
import MicroTournamentsSection from "@/components/MicroTournamentsSection";
import VenueAndLegacySection from "@/components/VenueAndLegacySection";
import Footer from "@/components/Footer";
import {
  getCupPlaques,
  getLeaderboardStandings,
  getMicroTournaments,
  getPointsRules,
} from "@/services/arenaService";

export default async function HomePage() {
  const [standings, tournaments, pointsRules, cupPlaques] = await Promise.all([
    getLeaderboardStandings(),
    getMicroTournaments(),
    getPointsRules(),
    getCupPlaques(),
  ]);

  return (
    <main className="pes-arena-app">
      <Navbar />
      <HeroPortada />
      <LeaderboardSection standings={standings} />
      <HowToQualifySection pointsRules={pointsRules} cupPlaques={cupPlaques} />
      <MicroTournamentsSection tournaments={tournaments} />
      <VenueAndLegacySection />
      <Footer />
    </main>
  );
}
