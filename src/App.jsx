import React, { useEffect, useState } from 'react';
import {
  Dumbbell,
  Droplets,
  Flame,
  Calendar,
  Target,
  Salad,
  Activity,
  Lightbulb,
  Trophy,
} from 'lucide-react';

export default function FitnessCoachPWA() {
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long' });

  const gymDays = ['Monday', 'Wednesday', 'Friday'];
  const isGymDay = gymDays.includes(today);

  const [weight, setWeight] = useState(() => {
    return Number(localStorage.getItem('weight')) || 86;
  });

  const [water, setWater] = useState(() => {
    return Number(localStorage.getItem('water')) || 0;
  });

  const [completedWorkout, setCompletedWorkout] = useState(false);

  useEffect(() => {
    localStorage.setItem('weight', weight);
  }, [weight]);

  useEffect(() => {
    localStorage.setItem('water', water);
  }, [water]);

  const goalWeight = 67;
  const remaining = (weight - goalWeight).toFixed(1);
  const lost = (86 - weight).toFixed(1);

  const workout = [
    {
      title: 'Treadmill Walking',
      reps: '15 Minutes',
      steps:
        'Walk slowly first. Increase speed slightly after 5 minutes. Keep breathing steady.',
    },
    {
      title: 'Leg Press Machine',
      reps: '3 x 12',
      steps: 'Place feet shoulder width apart. Push slowly. Do not lock knees.',
    },
    {
      title: 'Chest Press Machine',
      reps: '3 x 10',
      steps: 'Push handles forward slowly. Bring back under control.',
    },
    {
      title: 'Lat Pulldown',
      reps: '3 x 10',
      steps: 'Pull bar toward upper chest. Avoid swinging body.',
    },
    {
      title: 'Cycling',
      reps: '10 Minutes',
      steps: 'Maintain moderate speed. Focus on consistency.',
    },
  ];

  const meals = [
    {
      meal: 'Breakfast',
      calories: 350,
      food: 'Oats + Banana + Peanut Butter',
      how: 'Microwave oats for 2 minutes. Slice banana. Add peanut butter.',
    },
    {
      meal: 'Lunch',
      calories: 500,
      food: 'Air Fryer Chicken + Rice + Vegetables',
      how: 'Cook chicken at 180°C for 16 mins. Microwave rice and vegetables.',
    },
    {
      meal: 'Snack',
      calories: 150,
      food: 'Greek Yogurt + Apple',
      how: 'No preparation needed.',
    },
    {
      meal: 'Dinner',
      calories: 500,
      food: 'Air Fryer Salmon + Potatoes',
      how: 'Cook salmon for 12 mins. Air fry potato wedges for 15 mins.',
    },
  ];

  const weekly = [
    ['Monday', 'Gym'],
    ['Tuesday', 'Rest'],
    ['Wednesday', 'Gym'],
    ['Thursday', 'Rest'],
    ['Friday', 'Gym'],
    ['Saturday', 'Rest'],
    ['Sunday', 'Rest'],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Hero Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-zinc-900 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full">
              Personal Dashboard
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight mt-2">
              Fitness Coach PWA
            </h1>
            <p className="mt-1 text-slate-300 font-medium">
              Beginner Fat Loss & Gym Habit Builder
            </p>

            <div className="mt-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-bold tracking-wide">
                  Today is {today} —{' '}
                  <span
                    className={isGymDay ? 'text-emerald-400' : 'text-amber-400'}
                  >
                    {isGymDay ? 'Gym Day' : 'Rest Day'}
                  </span>
                </h2>
              </div>

              <p className="mt-2 text-slate-300 text-sm md:text-base leading-relaxed">
                {isGymDay
                  ? 'Your goal today is simply to show up and finish the workout. Consistency builds habits!'
                  : 'Recovery matters. Focus on walking, hydration, and hitting your exact nutrition goals.'}
              </p>
            </div>
          </div>
        </div>

        {/* Core Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-2.5 mb-3 text-slate-500">
              <Target className="w-5 h-5 text-indigo-500" />
              <h3 className="font-semibold text-sm">Current Weight</h3>
            </div>
            <div className="relative mt-1">
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full font-bold text-2xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 rounded-xl p-2 bg-slate-50 border-0"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-bold text-slate-400">
                kg
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-2.5 mb-3 text-slate-500">
              <Flame className="w-5 h-5 text-emerald-500" />
              <h3 className="font-semibold text-sm">Weight Lost</h3>
            </div>
            <p className="text-3xl font-bold text-emerald-600 tabular-nums">
              {lost}
              <span className="text-lg font-medium text-slate-400 ml-1">
                kg
              </span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-2.5 mb-3 text-slate-500">
              <Activity className="w-5 h-5 text-amber-500" />
              <h3 className="font-semibold text-sm">Remaining</h3>
            </div>
            <p className="text-3xl font-bold text-amber-600 tabular-nums">
              {remaining}
              <span className="text-lg font-medium text-slate-400 ml-1">
                kg
              </span>
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-2.5 mb-3 text-slate-500">
              <Salad className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold text-sm">Daily Target</h3>
            </div>
            <p className="text-3xl font-bold text-slate-800 tabular-nums">
              1500
              <span className="text-lg font-medium text-slate-400 ml-1">
                kcal
              </span>
            </p>
          </div>
        </div>

        {/* Trackers Layout Split */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Water Tracker Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <Droplets className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    Water Tracker
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    Daily Goal: 2.5 Litres
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full tabular-nums">
                {((water / 2500) * 100).toFixed(0)}% Done
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden mb-3">
              <div
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-4 rounded-full transition-all duration-300"
                style={{ width: `${Math.min((water / 2500) * 100, 100)}%` }}
              />
            </div>

            <p className="text-sm font-semibold text-slate-600 mb-5 tabular-nums">
              {water}ml / 2500ml
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => setWater(water + 250)}
                className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium text-sm rounded-xl py-2.5 transition-colors"
              >
                +250ml
              </button>
              <button
                onClick={() => setWater(water + 500)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl py-2.5 shadow-sm shadow-blue-200 transition-colors"
              >
                +500ml
              </button>
              <button
                onClick={() => setWater(0)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium text-sm rounded-xl py-2.5 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Weekly Schedule Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Weekly Schedule
                </h2>
                <p className="text-xs text-slate-400 font-medium">
                  3-Day Beginner Split
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {weekly.map(([day, type], index) => {
                const isToday = day === today;
                return (
                  <div
                    key={index}
                    className={`flex justify-between items-center px-4 py-2.5 rounded-xl transition-all ${
                      isToday
                        ? 'ring-2 ring-slate-800 bg-slate-50'
                        : 'bg-white border border-slate-100'
                    }`}
                  >
                    <span
                      className={`font-medium text-sm ${
                        isToday ? 'text-slate-900 font-bold' : 'text-slate-600'
                      }`}
                    >
                      {day} {isToday && '•'}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                        type === 'Gym'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {type}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dynamic Activity / Workout Grid Block */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div
              className={`p-2 rounded-xl ${
                isGymDay
                  ? 'bg-emerald-50 text-emerald-600'
                  : 'bg-amber-50 text-amber-600'
              }`}
            >
              <Dumbbell className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                {isGymDay ? "Today's Workout Plan" : 'Rest Day Protocol'}
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                {isGymDay
                  ? 'Focus on proper form and controlled repetitions.'
                  : 'Active recovery & lifestyle targets.'}
              </p>
            </div>
          </div>

          {isGymDay ? (
            <div className="space-y-3">
              {workout.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex flex-col md:flex-row md:items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                      {item.steps}
                    </p>
                  </div>
                  <span className="self-start md:self-auto bg-white border border-slate-200 text-slate-700 text-xs font-bold tracking-wide px-3 py-1.5 rounded-xl shadow-xs shrink-0 whitespace-nowrap">
                    {item.reps}
                  </span>
                </div>
              ))}

              {!completedWorkout ? (
                <button
                  onClick={() => setCompletedWorkout(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base rounded-2xl p-4 mt-4 shadow-md shadow-emerald-100 transition-all transform active:scale-[0.99]"
                >
                  Mark Workout Complete
                </button>
              ) : (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl p-4 mt-4 flex items-center gap-3">
                  <Trophy className="w-5 h-5 text-emerald-600 shrink-0" />
                  <p className="text-sm font-semibold">
                    Awesome job! Workout tracked. Remember, consistency matters
                    infinitely more than perfection.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center font-semibold text-slate-700 text-sm">
                Walk 6,000–8,000 steps
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center font-semibold text-slate-700 text-sm">
                Stretch for 10 minutes
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center font-semibold text-slate-700 text-sm">
                Stay under calorie target
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center font-semibold text-slate-700 text-sm">
                Sleep minimum 7 hours
              </div>
            </div>
          )}
        </div>

        {/* Meal Planner Component */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
              <Salad className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Today’s Meal Plan
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Calorie target optimized for safe fat loss
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {meals.map((meal, index) => (
              <div
                key={index}
                className="bg-slate-50/50 border border-slate-100 rounded-2xl p-5 hover:bg-slate-50 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-slate-800">
                    {meal.meal}
                  </h3>
                  <span className="bg-orange-50 text-orange-700 text-xs font-bold px-2.5 py-1 rounded-full tabular-nums border border-orange-100">
                    {meal.calories} kcal
                  </span>
                </div>

                <p className="mt-2 text-base font-semibold text-indigo-950">
                  {meal.food}
                </p>
                <p className="mt-1 text-xs text-slate-500 font-medium leading-relaxed bg-white border border-slate-100/80 rounded-xl p-2.5">
                  {meal.how}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Informational Guidance Layout */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-indigo-950">
              <Lightbulb className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl font-bold">Belly Fat Reduction Tips</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">
                ✓ Stay in calorie deficit consistently.
              </li>
              <li className="flex items-center gap-2">
                ✓ Walk daily even on non-gym days.
              </li>
              <li className="flex items-center gap-2">
                ✓ Do not rely on only ab workouts.
              </li>
              <li className="flex items-center gap-2">
                ✓ Remove liquid calories and junk snacks.
              </li>
              <li className="flex items-center gap-2">
                ✓ Track body weight weekly, not daily.
              </li>
              <li className="flex items-center gap-2">
                ✓ Focus on long-term consistency.
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4 text-indigo-950">
              <Dumbbell className="w-5 h-5 text-emerald-500" />
              <h2 className="text-xl font-bold">Beginner Gym Advice</h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
              <li className="flex items-center gap-2">
                ✓ Use lighter weights first.
              </li>
              <li className="flex items-center gap-2">
                ✓ Learn correct form before increasing weight.
              </li>
              <li className="flex items-center gap-2">
                ✓ Do not compare yourself to others in gym.
              </li>
              <li className="flex items-center gap-2">
                ✓ Showing up matters more than intensity.
              </li>
              <li className="flex items-center gap-2">
                ✓ Diet controls most fat loss results.
              </li>
              <li className="flex items-center gap-2">
                ✓ Track attendance and food honestly.
              </li>
            </ul>
          </div>
        </div>

        {/* Premium Motivation Banner */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-950 text-slate-200 rounded-3xl p-6 md:p-8 shadow-xl text-center md:text-left">
          <h2 className="text-xl font-bold text-white mb-2 tracking-wide">
            Coach's Mindset Memo
          </h2>
          <p className="text-sm md:text-base text-slate-300 leading-relaxed font-normal">
            Your current goal is not becoming athletic overnight. Your goal is
            becoming consistent enough that gym attendance and controlled eating
            become normal daily realities. Losing 19kg in 6–9 months is entirely
            realistic if you stop treating motivation as your engine and instead
            rely entirely on your routine.
          </p>
        </div>
      </div>
    </div>
  );
}
