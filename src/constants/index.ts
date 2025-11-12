export const USER_PROGRAMS = [
  // ... (Original users Sarah, Michael, Elena remain here)
  {
    id: 4,
    first_name: "Robert",
    profilePic: "https://randomuser.me/api/portraits/men/80.jpg",
    fitness_goal: "General Health & Mobility",
    height: "5'8\"",
    weight: "185 lbs",
    age: 68, // <-- Key Change
    workout_days: 3, // Low frequency to start
    injuries: "Knee arthritis, mild shoulder stiffness", // <-- Key Change
    fitness_level: "Beginner",
    equipment_access: "Light Dumbbells, Resistance Bands",
    dietary_restrictions: "Low Sodium (High Blood Pressure)", // <-- Key Change
    workout_plan: {
      title: "Active Aging: Mobility & Low-Impact Strength", // <-- Key Change
      weekly_schedule: [
        { day: "Monday", focus: "Chair-Based Strength & Balance", duration: "25 min" },
        { day: "Wednesday", focus: "Gentle Stretching & Range of Motion", duration: "20 min" },
        { day: "Friday", focus: "Walking & Light Resistance Bands", duration: "30 min" },
      ],
      description:
        "This program focuses entirely on safety, improving balance, and maintaining muscle mass using joint-friendly, low-impact movements. All exercises can be modified to be performed seated or near a stable surface for balance support.",
    },
    diet_plan: {
      title: "Heart-Healthy, Low-Sodium Nutrition", // <-- Key Change
      daily_calories: "1,700 calories", // Appropriate range for moderate activity level
      macros: { protein: "25%", carbs: "55%", fats: "20%" },
      meal_examples: [
        { meal: "Breakfast", example: "Scrambled eggs (no added salt) with whole-grain toast and avocado" },
        { meal: "Lunch", example: "Large mixed bean and vegetable salad with homemade vinaigrette" },
        { meal: "Dinner", example: "Baked cod with steamed broccoli and brown rice" },
        { meal: "Snacks", example: "Fresh fruit, plain nuts, or small plain yogurt" },
      ],
      description:
        "A heart-healthy plan emphasizing low sodium to manage blood pressure. Focus is on fresh produce, lean protein, and avoiding processed foods which are typically high in salt and hidden sugars. Adequate protein supports muscle maintenance.",
    },
  },
];