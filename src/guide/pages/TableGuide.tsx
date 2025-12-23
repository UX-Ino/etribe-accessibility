import React from 'react';
import { Table } from '../../components';
import { ComponentViewer } from '../ComponentViewer';

export const TableGuide: React.FC = () => {
  type User = {
    id: number;
    name: string;
    email: string;
    role: string;
  };

  type Product = {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
  };

  const userColumns = [
    { key: 'id' as keyof User, header: 'ID' },
    { key: 'name' as keyof User, header: '이름' },
    { key: 'email' as keyof User, header: '이메일' },
    { key: 'role' as keyof User, header: '역할' },
  ];

  const userData: User[] = [
    { id: 1, name: '김철수', email: 'kim@example.com', role: '관리자' },
    { id: 2, name: '이영희', email: 'lee@example.com', role: '사용자' },
    { id: 3, name: '박민수', email: 'park@example.com', role: '사용자' },
  ];

  const productColumns = [
    { key: 'id' as keyof Product, header: 'ID' },
    { key: 'name' as keyof Product, header: '상품명' },
    { key: 'category' as keyof Product, header: '카테고리' },
    { key: 'price' as keyof Product, header: '가격' },
    { key: 'stock' as keyof Product, header: '재고' },
  ];

  const productData: Product[] = [
    { id: 1, name: '노트북', category: '전자제품', price: 1200000, stock: 15 },
    { id: 2, name: '마우스', category: '전자제품', price: 25000, stock: 50 },
    { id: 3, name: '키보드', category: '전자제품', price: 80000, stock: 30 },
    { id: 4, name: '모니터', category: '전자제품', price: 350000, stock: 20 },
  ];

  return (
    <div className="guide-page">
      <h1>Table 컴포넌트</h1>
      <p className="guide-intro">
        데이터를 행과 열로 구조화하여 표시하는 테이블 컴포넌트입니다. 타입 안전성을 제공하는 제네릭 컴포넌트입니다.
      </p>

      <section className="guide-section">
        <h2>사용 가이드</h2>
        <ul>
          <li><strong>타입 안전성</strong>: TypeScript 제네릭을 사용하여 컬럼과 데이터의 타입을 보장합니다</li>
          <li><strong>컬럼 정의</strong>: 각 컬럼은 데이터 객체의 키와 표시할 헤더 텍스트를 포함합니다</li>
          <li><strong>반응형</strong>: 작은 화면에서는 스크롤이 가능하도록 스타일링되어 있습니다</li>
          <li><strong>접근성</strong>: caption 요소가 포함되어 스크린 리더 사용자를 위한 접근성을 제공합니다</li>
        </ul>
      </section>

      <section className="guide-section">
        <h2>확장 가능성</h2>
        <p>현재 Table 컴포넌트는 기본적인 기능을 제공합니다. 필요에 따라 다음 기능을 추가할 수 있습니다:</p>
        <ul>
          <li>정렬 (Sorting)</li>
          <li>필터링 (Filtering)</li>
          <li>페이지네이션 (Pagination)</li>
          <li>행 선택 (Row Selection)</li>
          <li>커스텀 셀 렌더링</li>
          <li>고정 헤더 (Sticky Header)</li>
        </ul>
      </section>

      {/* Props API */}
      <section className="guide-section">
        <h2>Props API</h2>
        <table className="props-table">
          <thead>
            <tr>
              <th>Prop</th>
              <th>Type</th>
              <th>Default</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>columns</code></td>
              <td>Column&lt;T&gt;[]</td>
              <td>-</td>
              <td>테이블 컬럼 정의 (필수)</td>
            </tr>
            <tr>
              <td><code>data</code></td>
              <td>T[]</td>
              <td>-</td>
              <td>테이블 데이터 배열 (필수)</td>
            </tr>
          </tbody>
        </table>
        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
          <strong>Column 타입:</strong> <code>{`{ key: keyof T; header: string }`}</code>
        </p>
      </section>

      <ComponentViewer
        title="기본 사용법"
        description="columns와 data를 전달하여 테이블을 생성합니다."
        component={
          <Table columns={userColumns} data={userData} />
        }
        code={`type User = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const columns = [
  { key: 'id' as keyof User, header: 'ID' },
  { key: 'name' as keyof User, header: '이름' },
  { key: 'email' as keyof User, header: '이메일' },
  { key: 'role' as keyof User, header: '역할' },
];

const data: User[] = [
  { id: 1, name: '김철수', email: 'kim@example.com', role: '관리자' },
  { id: 2, name: '이영희', email: 'lee@example.com', role: '사용자' },
  { id: 3, name: '박민수', email: 'park@example.com', role: '사용자' },
];

<Table columns={columns} data={data} />`}
      />

      <ComponentViewer
        title="상품 목록 테이블"
        description="다양한 데이터 타입을 표시하는 예제입니다."
        component={
          <Table columns={productColumns} data={productData} />
        }
        code={`type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
};

const columns = [
  { key: 'id' as keyof Product, header: 'ID' },
  { key: 'name' as keyof Product, header: '상품명' },
  { key: 'category' as keyof Product, header: '카테고리' },
  { key: 'price' as keyof Product, header: '가격' },
  { key: 'stock' as keyof Product, header: '재고' },
];

const data: Product[] = [
  { id: 1, name: '노트북', category: '전자제품', price: 1200000, stock: 15 },
  { id: 2, name: '마우스', category: '전자제품', price: 25000, stock: 50 },
  { id: 3, name: '키보드', category: '전자제품', price: 80000, stock: 30 },
];

<Table columns={columns} data={data} />`}
      />

      <ComponentViewer
        title="빈 데이터"
        description="데이터가 없을 때의 표시 예제입니다."
        component={
          <Table columns={userColumns} data={[]} />
        }
        code={`<Table columns={columns} data={[]} />`}
      />


    </div>
  );
};
