// q: [設問, 正解, 誤答, 誤答, 誤答, 解説]
const READINGS=[
{title:'社内メール：オフィス改装',text:`To: All Staff
From: Karen Mills, Office Manager
Date: March 3
Subject: Third-floor renovation

The third floor will be renovated from March 10 to March 21. During this period, the Sales Department will work in Conference Rooms A and B on the second floor. Meetings normally held in those rooms should be moved to the cafeteria annex, which can be reserved through the front desk.

Sales staff are asked to pack their documents into the boxes provided by 5 P.M. on March 7. Computers will be moved by the IT team over the weekend, so please do not disconnect them yourselves.`,q:[
['What is the purpose of the e-mail?','To explain arrangements during construction work','To announce a new sales manager','To ask for bids on a renovation','To report a computer problem','件名と第1段落から、改装中の対応を知らせるメールです。'],
['Where will the Sales Department work from March 10?','In conference rooms','In the cafeteria annex','At the front desk','On the third floor','第1段落：2階の会議室AとBで勤務します。'],
['What are Sales staff asked NOT to do?','Disconnect their computers','Pack their documents','Reserve a room','Work on the weekend','最終文：コンピューターは自分で取り外さないよう指示されています。']]},
{title:'広告：スポーツジム',text:`Riverside Fitness — Spring Membership Offer

Join between April 1 and April 30 and pay no enrollment fee (regularly $50). Monthly membership is $40 and includes use of the gym and pool. Group classes are available for an additional $15 per month.

Members who sign a twelve-month contract will also receive a free sports bag. Visit our front desk with a photo ID to register. Online registration is not available for this offer.`,q:[
['What is being waived in April?','The enrollment fee','The monthly fee','The class fee','The contract fee','waive（免除する）。入会金50ドルが無料です。'],
['How much would a member pay per month to use the pool and take group classes?','$55','$40','$50','$65','会費40ドル＋クラス15ドル＝55ドルです。'],
['How can someone register for the offer?','By visiting in person','By completing an online form','By calling the gym','By sending an e-mail','受付に身分証を持参します。オンライン登録は対象外です。']]},
{title:'お知らせと返信：研修日の変更',text:`NOTICE
The customer service workshop scheduled for Tuesday, June 4, has been moved to Thursday, June 6, because the instructor's flight was canceled. The time (1–4 P.M.) and location (Room 205) remain the same. Employees who cannot attend on the new date should e-mail Daniel Ortiz by May 31.

E-MAIL
From: Mina Sato
To: Daniel Ortiz

Daniel, I will be visiting a client in Kobe on the new date. Is there another session I could join? I was really looking forward to this training.`,q:[
['Why was the workshop rescheduled?','A flight was canceled.','A room was unavailable.','A client changed plans.','Too few people signed up.','講師の航空便が欠航になりました。'],
['What can be inferred about Ms. Sato?','She cannot attend on June 6.','She is the instructor.','She works in Room 205.','She missed the May 31 deadline.','新しい日（6月6日）は神戸で顧客を訪問します。'],
['What does Ms. Sato ask about?','An alternative session','A travel refund','The location of the workshop','The name of the instructor','「参加できる別の回はあるか」と尋ねています。']]}
];
