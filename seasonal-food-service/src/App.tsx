import { useState } from 'react';
import './App.css';

interface Recipe {
  id: number;
  name: string;
  instructions: string;
}

interface SeasonalFood {
  id: number;
  name: string;
  recipes: Recipe[];
}

const seasonalFoodsData: SeasonalFood[] = [
  {
    id: 1,
    name: '딸기',
    recipes: [
      { id: 101, name: '딸기 요거트 스무디', instructions: '딸기, 요거트, 우유를 넣고 갈아주세요.' },
      { id: 102, name: '딸기 샐러드', instructions: '딸기와 채소를 섞고 발사믹 드레싱을 뿌려주세요.' },
    ],
  },
  {
    id: 2,
    name: '쭈꾸미',
    recipes: [
      { id: 201, name: '쭈꾸미 볶음', instructions: '쭈꾸미와 야채를 매콤하게 볶아주세요.' },
      { id: 202, name: '쭈꾸미 숙회', instructions: '살짝 데친 쭈꾸미를 초장에 찍어 드세요.' },
    ],
  },
  {
    id: 3,
    name: '냉이',
    recipes: [
      { id: 301, name: '냉이 된장국', instructions: '냉이와 된장을 넣고 시원하게 끓여주세요.' },
      { id: 302, name: '냉이 무침', instructions: '데친 냉이에 양념을 넣고 조물조물 무쳐주세요.' },
    ],
  },
];

function App() {
  const [selectedFood, setSelectedFood] = useState<SeasonalFood | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <div className="seasonal-food-service">
      <header className="app-header">
        <h1>매월 제철 음식과 조리법</h1>
      </header>
      <main className="app-main">
        <section className="seasonal-foods-section">
          <h2>이번 달 제철 음식</h2>
          <ul>
            {seasonalFoodsData.map((food) => (
              <li key={food.id} onClick={() => {
                setSelectedFood(food);
                setSelectedRecipe(null); // Reset recipe when a new food is selected
              }}>
                {food.name}
              </li>
            ))}
          </ul>
        </section>
        <section className="recipes-section">
          <h2>조리법</h2>
          {selectedFood ? (
            <div>
              <h3>{selectedFood.name} 레시피</h3>
              <ul>
                {selectedFood.recipes.map((recipe) => (
                  <li key={recipe.id} onClick={() => setSelectedRecipe(recipe)}>
                    {recipe.name}
                  </li>
                ))}
              </ul>
              {selectedRecipe && selectedFood.id === selectedRecipe.id ? (
                <div>
                  <h4>{selectedRecipe.name}</h4>
                  <p>{selectedRecipe.instructions}</p>
                </div>
              ) : (
                <p>레시피를 선택해주세요.</p>
              )}
            </div>
          ) : (
            <p>제철 음식을 선택해주세요.</p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
