// 초기 로딩용 목데이터
export const initialRecipes = [
  {
    id: 'r-1',
    image: '/images/americano.jpg',
    name: '아메리카노',
    category: '커피',
    cup_size: 'M',
    iced: true,
    ingredients: '에스프레소 2샷\n정수 250ml\n얼음 가득',
    steps: '컵에 얼음 채우기\n에스프레소 추출 후 붓기\n정수로 라인까지 채우기',
    tools: '에스프레소 머신\n얼음 스쿱\n정수 디스펜서',
    tips: '샷 추출 25~30초 유지'
  },
  {
    id: 'r-2',
    image: '/images/americano.jpg',
    name: '카페라떼',
    category: '커피',
    cup_size: 'M',
    iced: false,
    ingredients: '에스프레소 2샷\n스팀밀크 200ml',
    steps: '에스프레소 추출\n우유 스팀 후 컵에 붓기\n샷을 위에 천천히 붓기',
    tools: '피처\n서모미터',
    tips: '우유 온도 60~65℃'
  }
] as const;
