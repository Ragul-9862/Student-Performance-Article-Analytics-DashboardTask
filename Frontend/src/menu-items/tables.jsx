// ==============================|| MENU ITEMS - TABLES ||============================== //

const tableComponents = {
  id: 'tables',

  type: 'group',
  children: [
    {
      id: 'bootstrap-table',
      title: 'Registeration',
      type: 'collapse',
      icon: <i className="ph ph-table" />,
      children: [
        {
          id: 'teacher-table',
          title: 'Teacher',
          type: 'item',
          url: '/login'
        },
        {
          id: 'student-table',
          title: 'Student',
          type: 'item',
          url: '/login'
        }
      ]
    }
  ]
};

export default tableComponents;
