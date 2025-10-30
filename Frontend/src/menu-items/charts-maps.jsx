// ==============================|| MENU ITEMS - CHARTS & MAPS ||============================== //

const chartsMaps = {
  id: 'charts-maps',
  title: 'Charts-maps',
  type: 'group',
  children: [
    {
      id: 'charts',
      title: 'Charts',
      type: 'collapse',
      icon: <i className="ph ph-chart-donut" />,
      children: [
        {
          id: 'apex-chart',
          title: 'Apex chart',
          type: 'item',
          url: '/charts/apex-chart'
        }
      ]
    }
    
  ]
};

export default chartsMaps;
