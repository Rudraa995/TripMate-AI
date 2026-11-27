import { supabase } from "../src/lib/supabase";
import { trips, expenses, user, packingItems, notifications, destinations } from "../src/lib/mockData";

async function seed() {
  console.log("Seeding trips...");
  const { error: e1 } = await supabase.from("trips").upsert(
    trips.map((t) => ({
      id: t.id,
      name: t.name,
      destination: t.destination,
      country: t.country,
      image: t.image,
      start_date: t.startDate,
      end_date: t.endDate,
      travelers: t.travelers,
      budget: t.budget,
      spent: t.spent ?? null,
      status: t.status,
      itinerary: t.itinerary ?? null,
      accommodation: t.accommodation ?? null,
      transportation: t.transportation ?? null,
      documents: t.documents ?? null,
    }))
  );
  if (e1) console.error("trips", e1);

  console.log("Seeding expenses...");
  const { error: e2 } = await supabase.from("expenses").upsert(
    expenses.map((e) => ({
      id: e.id,
      name: e.name,
      amount: e.amount,
      category: e.category,
      date: e.date,
      payment_method: e.paymentMethod,
      description: e.description ?? null,
    }))
  );
  if (e2) console.error("expenses", e2);

  console.log("Seeding destinations...");
  const { error: e3 } = await supabase.from("destinations").upsert(
    destinations.map((d) => ({
      id: d.id,
      name: d.name,
      country: d.country,
      image: d.image,
      rating: d.rating,
      budget: d.budget,
      best_time: d.bestTime,
      category: d.category,
      description: d.description ?? null,
      attractions: d.attractions ?? null,
      restaurants: d.restaurants ?? null,
      tips: d.tips ?? null,
    }))
  );
  if (e3) console.error("destinations", e3);

  console.log("Seeding demo auth user...");
  const { data: authData, error: authErr } = await supabase.auth.signUp({
    email: "demo@tripmate.ai",
    password: "12345678",
    options: { data: { username: "rudraa@995", gender: "male" } },
  });
  if (authErr) console.error("auth", authErr);
  const demoId = authData?.user?.id || "u1";

  console.log("Seeding user...");
  const { error: e4 } = await supabase.from("users").upsert({
    id: demoId,
    name: user.name,
    email: user.email,
    phone: user.phone,
    country: user.country,
    gender: user.gender ?? null,
    avatar: user.avatar,
    total_trips: user.totalTrips,
    places_visited: user.placesVisited,
    countries_explored: user.countriesExplored,
    completed_trips: user.completedTrips,
    preferences: user.preferences,
  });
  if (e4) console.error("users", e4);

  console.log("Seeding notifications...");
  const { error: e5 } = await supabase.from("notifications").upsert(
    notifications.map((n) => ({
      id: n.id,
      title: n.title,
      message: n.message,
      time: n.time,
      read: n.read,
    }))
  );
  if (e5) console.error("notifications", e5);

  console.log("Seeding packing items...");
  const { error: e6 } = await supabase.from("packing_items").upsert(
    packingItems.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      checked: p.checked,
    }))
  );
  if (e6) console.error("packing", e6);

  console.log("Done.");
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
