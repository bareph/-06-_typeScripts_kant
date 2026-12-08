// MenuCard component
import type { Menu } from "./types";

// 이 컴포넌트가 받는 props 정의
type MenuCardProps = {
    // 출력 정보
    menu: Menu;
    // 담기 버튼 클릭 시 App에게 장바구니에 담았다는 것을 알릴 함수
    onAdd: (menu: Menu) => void;
}
export default function MeniCard({ menu, onAdd }: MenuCardProps) {
    // const [count, setCount] = useState(0);
    // card design JSX(JavaScript XML)
    return (
        <article className="rounded-2xl bg-white p-5 shadow-sm">
            {/* 메뉴 그림 */}
            <div className="mb-4 rounded-xl bg-amber-100 p-8 text-center text-4xl">{menu.category === "coffee" ? "☕" : "🍵"}</div>
            {/* 메뉴 이름 name과 가격 */}
            <h2 className="text-xl font-bold">{menu.name}</h2>
            <p className="mt-2 text-stone-500">{menu.price.toLocaleString()}원</p>
            {/* 장바구니 담기 버튼 */}
            <button className="cursor-pointer mt-4 w-full rounded-xl bg-stone-900 p-3 font-semibold text-white hover:bg-stone-700"
                onClick={() => onAdd(menu)}
            >
                담기
            </button>
        </article>
    );
}