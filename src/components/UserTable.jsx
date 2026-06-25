import React from 'react';
import './UserTable.css';

function UserTable({ usuarios }) {
  return (
    <div className="table-wrapper">
      <table className="dashboard-table">
        <thead>
          <tr className="th-row">
            <th className="table-th">ID</th>
            <th className="table-th">Nombre</th>
            <th className="table-th">Email</th>
            <th className="table-th">Empresa</th>
            <th className="table-th">Ciudad</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id} className="table-tr">
              <td className="table-td">{usuario.id}</td>
              <td className="table-td user-name-cell">{usuario.name}</td>
              <td className="table-td">{usuario.email}</td>
              <td className="table-td">{usuario.company.name}</td>
              <td className="table-td">{usuario.address.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;