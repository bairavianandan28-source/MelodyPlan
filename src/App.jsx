import React, { useState, useEffect } from "react";
import "./App.css";

const filmSongs = [
  "Oho Megam Vanthatho", "Oru Iniya Manathu", "Naan Oru Sindhu",
  "Poo Pookum Osai", "Vaan Megam", "Konjum Mainakkale",
  "Enna Solla", "Chinna Chinna Vanna Kuyil", "Vaa Vaathi",
  "Vanthathey Oh Kungumam", "Ennule Ennule", "Kannodu Kanbathellem",
  "Azhagu Malar Aada", "Kanna Nee Nee Thoongada",
  "Sotta Sotta Nanaithu Taj Mahal", "Roja Poo Aadi Vanthathu",
  "Maalayil Yaaro", "Kai Veesum", "Kuyil Paatu", "Poovarasam Poo",
  "Podi Nadaya", "Ennai Thottu Allikonda", "Konjam Nilavu",
  "Pallaku Kuthirayila", "Akkadanu Nanga", "Mutha Mazhai",
  "Thala Kodum", "Natham En Jeevane", "Poraney Poraney",
  "Malargale Malargale", "Oru Deivam Thandha Poove", "Pon Vanam"
];

const carnaticSongs = [
  "Venunada Baaro", "Muruga Muruga", "Atma Rama",
  "Jaya Jaya Devi", "Paluke Bangaramayana", "Vande Minakshitvam",
  "Kaithala Niraikani", "Ninnukori (Mohanam)",
  "Ninnukori (Vasantha)", "Muddugare",
  "Shuddha Dhanyasi Raagam Varnam"
];

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const initialPlan = days.map((day, i) => ({
  day,
  film: filmSongs[i],
  carnatic: carnaticSongs[i % carnaticSongs.length]
}));

export default function App() {
  const [plan, setPlan] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("melody-plan")) || initialPlan;
    } catch {
      return initialPlan;
    }
  });

  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("melody-done")) || {};
    } catch {
      return {};
    }
  });

  const [active, setActive] = useState("Today");

  useEffect(() => {
    localStorage.setItem("melody-plan", JSON.stringify(plan));
  }, [plan]);

  useEffect(() => {
    localStorage.setItem("melody-done", JSON.stringify(completed));
  }, [completed]);

  const today = (new Date().getDay() + 6) % 7;
  const finishedDays = days.filter((d, i) =>
    completed[i]?.exercise && completed[i]?.film && completed[i]?.carnatic
  ).length;

  const toggle = (i, task) => {
    setCompleted(old => ({
      ...old,
      [i]: { ...old[i], [task]: !old[i]?.[task] }
    }));
  };

  const editSong = (i, field, value) => {
    setPlan(old => old.map((d, index) =>
      index === i ? { ...d, [field]: value } : d
    ));
  };

  return (
    <main className="app">
      <header className="hero">
        <div className="brand">🎵 MelodyPlan</div>
        <p>Your little space to practise and grow ✨</p>
        <nav>
          {["Today", "Weekly Plan", "My Songs", "Progress"].map(tab =>
            <button className={active === tab ? "selected" : ""}
              onClick={() => setActive(tab)} key={tab}>{tab}</button>
          )}
        </nav>
      </header>

      {active === "Today" && (
        <section className="panel">
          <h1>Today's Music Practice 🌷</h1>
          <p>{days[today]} · Your daily 30-minute session</p>
          <div className="task">
            <span>🎤 Carnatic Vocal Exercise</span><b>15 min</b>
            <label><input type="checkbox" checked={!!completed[today]?.exercise}
              onChange={() => toggle(today, "exercise")}/> Completed</label>
          </div>
          <div className="task pink">
            <span>🎶 Film Song</span><b>10 min</b>
            <strong>{plan[today].film}</strong>
            <label><input type="checkbox" checked={!!completed[today]?.film}
              onChange={() => toggle(today, "film")}/> Completed</label>
          </div>
          <div className="task green">
            <span>🎼 Carnatic Song</span><b>5 min</b>
            <strong>{plan[today].carnatic}</strong>
            <label><input type="checkbox" checked={!!completed[today]?.carnatic}
              onChange={() => toggle(today, "carnatic")}/> Completed</label>
          </div>
          <p className="note">Your Wednesday and Thursday music classes are additional!</p>
        </section>
      )}

      {active === "Weekly Plan" && (
        <section className="panel">
          <h1>My Weekly Timetable 🌈</h1>
          {plan.map((d, i) => (
            <div className="day" key={d.day}>
              <h3>{d.day}</h3>
              <p>🎤 Vocal exercise · 15 min</p>
              <label>Film song · 10 min
                <input value={d.film} onChange={e => editSong(i, "film", e.target.value)}/>
              </label>
              <label>Carnatic song · 5 min
                <input value={d.carnatic} onChange={e => editSong(i, "carnatic", e.target.value)}/>
              </label>
              <p className="status">
                {["exercise", "film", "carnatic"].every(t => completed[i]?.[t])
                  ? "✅ Practice completed!" : "✨ Keep practising!"}
              </p>
            </div>
          ))}
        </section>
      )}

      {active === "My Songs" && (
        <section className="panel">
          <h1>My Song Library 🎵</h1>
          <h2>Film Songs · {filmSongs.length}</h2>
          {filmSongs.map((s, i) => <p key={i}>🎶 {s}</p>)}
          <h2>Carnatic Songs · {carnaticSongs.length}</h2>
          {carnaticSongs.map((s, i) => <p key={i}>🎼 {s}</p>)}
        </section>
      )}

      {active === "Progress" && (
        <section className="panel">
          <h1>My Progress 🌟</h1>
          <h2>{finishedDays} / 7 days completed</h2>
          <div className="progress">
            <div style={{ width: `${finishedDays / 7 * 100}%` }} />
          </div>
          {days.map((d, i) => (
            <p key={d}>{d}: {["exercise", "film", "carnatic"].filter(t =>
              completed[i]?.[t]).length}/3 tasks completed</p>
          ))}
        </section>
      )}

      <footer>Made with music and love 💗 · MelodyPlan</footer>
    </main>
  );
}