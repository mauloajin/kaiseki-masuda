import "./google-name.css";
import "./globals.css";
const originalMetadata: import("next").Metadata ={"title": "懐石料理 桝田｜心斎橋の日本料理・昼夜の予約案内", "description": "心斎橋駅徒歩2分。旬の懐石料理と白木のカウンター、個室をご案内。昼の予約は電話・来店時、夜はオンライン予約に対応。", "alternates": {"canonical": "https://kaiseki-masuda.vercel.app/"}, "openGraph": {"title": "懐石料理 桝田｜心斎橋の日本料理・昼夜の予約案内", "description": "心斎橋駅徒歩2分。旬の懐石料理と白木のカウンター、個室をご案内。昼の予約は電話・来店時、夜はオンライン予約に対応。", "url": "https://kaiseki-masuda.vercel.app/", "type": "website", "locale": "ja_JP", "images": ["https://kaiseki-masuda.vercel.app/images/refresh-hero.jpg"]}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"懐石料理 桝田", openGraph:{...originalMetadata.openGraph,title:"懐石料理 桝田"},twitter:{...originalMetadata.twitter,title:"懐石料理 桝田"}};
