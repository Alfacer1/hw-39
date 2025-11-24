const UserInfoDisplay = (props) => {
  
  const { name, role, age } = props;

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>Інформація про користувача</h3>
      <p>
        Ім'я: {name}
      </p>
      <p>
        Посада:{role}
      </p>
      <p>
        Вік:{age} років
      </p>
      
      {age < 30 && <small> (Молодий спеціаліст)</small>}
      {age >= 30 && <old> (Старий спеціаліст)</old>}
    </div>
  );
};

export default UserInfoDisplay;