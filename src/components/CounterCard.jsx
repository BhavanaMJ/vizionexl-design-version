function StatCard({ number, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = number;
    const duration = 2000;  
    const stepTime = 20;
    const step = Math.ceil(end / (duration / stepTime));

    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        start = end;
        clearInterval(interval);
        // repeat after a delay
        setTimeout(() => setCount(0), 1000);
      }
      setCount(start);
    }, stepTime);

    return () => clearInterval(interval);
  }, [number]);

  return (
    <div className="stat-card">
      <h2>{count}+</h2>
      <p>{label}</p>
    </div>
  );
}
