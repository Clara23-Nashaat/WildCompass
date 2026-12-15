import './FireBuilder.css';

function FireBuilder({ onSelectFire, onBackToAcademy, onNavigate }) {
  const campfireTypes = [
    {
      id: 'log-cabin',
      title: 'Log cabin fire / Council Fire',
      image: '/Rectangle 1.svg',
    },
    {
      id: 'pyramid',
      title: 'Pyramid fire',
      image: '/Rectangle 2.svg',
    },
    {
      id: 'reflector',
      title: 'Reflector fire',
      image: '/Rectangle 3.svg',
    },
    {
      id: 'hunters',
      title: "Hunter's fire",
      image: '/Rectangle 4.svg',
    },
    {
      id: 'star',
      title: 'Star fire',
      image: '/Rectangle 5.svg',
    },
    {
      id: 'cross',
      title: 'Cross fire',
      image: '/Rectangle 6.svg',
    },
    {
      id: 'trench',
      title: 'Trench fire',
      image: '/Rectangle 7.svg',
    },
    {
      id: 'tripod',
      title: 'Tripod fire',
      image: '/Rectangle 8.svg',
    },
    {
      id: 'hanging',
      title: 'Hanging by rope and two sticks',
      image: '/Rectangle 9.svg',
    },
  ];

  return (
    <div className="fb-wrapper">
      <main className="fb-main">
        <h1 className="fb-title">Fire Builder</h1>
        <h2 className="fb-subtitle">Types Of Campfires</h2>
        <div className="fb-grid">
          {campfireTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              className="fb-card"
              onClick={() => {
                if (onSelectFire) {
                  onSelectFire(item);
                } else {
                  alert(`Selected: ${item.title}`);
                }
              }}
            >
              <div className="fb-card-img-box">
                <img src={item.image} alt={item.title} className="fb-card-img" />
              </div>
              <span className="fb-card-label">{item.title}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

export default FireBuilder;