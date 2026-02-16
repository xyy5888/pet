
import { Pet, UserProfile } from './types';

export const USER_PROFILE: UserProfile = {
  name: "佐藤 さくら",
  location: "東京都",
  following: 12,
  followers: 5,
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5IYV-nLL9AsJzO7-UlOCRSmLJqNwj9f5sI0nU6WI_H-lBNkIrczqdgrRqdpQyqVB8Vxx-foo3aZsDCuDQBNPqBnL1G5HkwTBTmpEz85gNcGHZVwuFEYnu_tUsxt9uJyXyMlSJhIJlY5JU3ywYtKxovEhf10CXcks5TC4TpPtvON-yqdiGa36WskzbPZsLiVL9C3tWsrirPos4p6s_FIk5lZAl7UvRhViuu9sLNDGpvEmlqgKC6pRaQtKaBuORyEqSPLTdLYk7h0U",
  isVerified: true
};

export const MOCK_PETS: Pet[] = [
  {
    id: "1",
    name: "チャーリー",
    type: "dog",
    breed: "ビーグル",
    age: "4 歳",
    distance: "1.2 km先",
    gender: "オス",
    isEmergency: true,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXCs3meirQWrC5R5Enffo5u-TYJngHsDB3KIDMcYb2BhhGZdCL_mOtkEmDH7udDvWAnrA84_aPPX9ZLTfXiouajkfuEoZMOUindRdYUie-ZLUtrtpcNY6l8AdxBkZIGe9s4tCimdvbV5IrHaJEHgl6MaAmGN_2JUm0hx05pnTgMagNi6y_3oYC5alRMdoDMrBJu8e6iItgraNjjHx1YdVjsoCYd_R_udOzohTSviFRA7vv8hxEe3p9T92pncraRtX_IWsAj1-H7jk"
  },
  {
    id: "2",
    name: "ルナ",
    type: "cat",
    breed: "雑種",
    age: "8 ヶ月",
    distance: "3.4 km先",
    gender: "メス",
    isSoon: true,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJSlWOIcSmbetL_Lcg2hivGAeB65dV2fW26XWf21PXK6cSxvovpUlLbVhMNDfMRE7YWa0xxFdc2H-5a9o6_XkbPtAjZ_sJ78B2-5eSEv9vNl5VDdRoRSbacu1GgJ6xKAy4YGyZh6gFJt2S55FVbXAOFdBQLK77DVJgijM7UC8ipmWQXxeoaXndi7fgjd52rBxt-EBppJUYj4HK7sp8LjhybBbsx_3NdNnpu9DTcDAb1biLRAdIzzzI-1YzMW3YYq4sICAzFe17d8I"
  },
  {
    id: "3",
    name: "バディ",
    type: "dog",
    breed: "ゴールデンレトリバー",
    age: "2 歳",
    distance: "2.5 km先",
    gender: "オス",
    weight: "25 kg",
    health: "良好",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUr6Mu5R3WIlFcSYQgsF-FJYO3lsV6UXBs7w_1Wo_Cw_YiqwxOfaBJ5RPkopIzMzA1X8zogAczj-mP_-JRL15h6suuLGjfWE5TVVVp2KCfaBNZPAqr0XARQwgvj5-25Du99Fz4l2Tnp86lZZ21wMNFOOvKLAu5QjqzxJtB-s-0rKEYk0WlhnnrTvx6ZFZ7KkKgTV3RrXa7a8cXG3YdTs75etAelUUBVu1hHx0HgK1eUguZt4ukK_1-2VMEiKeAEVg_9py6KweF4GM",
    story: "バディは、とても穏やかで甘えん坊な男の子です。日向ぼっこが大好きで、お散歩が日課です。"
  },
  {
    id: "4",
    name: "ベラ",
    type: "cat",
    breed: "サバトラ",
    age: "4 ヶ月",
    distance: "1.8 km先",
    gender: "メス",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPTiud2nvIpZd-aVmRw_imSm5V17SET6R_5epZd9WYH2TSp8GBHJ1myISwbrURQkEe0WwgB4l2L1vQckGjLB4LnBN3rTFl9txJQlrmlMWziv-jANsG-oPrvFPr_j6e7l4zt1Pd6-OIA9X9ppReNvyflpscjq6_5NEJbyLjBliOcLPHoYkzO1CF4QpyCte5BSIgFGtbXCv_JlGcOuz8tsNhjEyAoqOXxoq7fCr8PKLcKW9g9dXelU-4a2r7MLfT-WnffbI-lfRujlk"
  },
  {
    id: "5",
    name: "マックス",
    type: "dog",
    breed: "ゴールデン",
    age: "5 ヶ月",
    distance: "5.0 km先",
    gender: "オス",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzVDQXA2l50KKMUsED1g9cpMKGFO3-Uo-JZ1xfbAEyv1So7TOzKcIYfl5CcxAXwaCixD8VcerM_LauGjxWMydxTFUWjDFsIvrwctQo8Dzn6Pn-w6UnwBNCywOOrmfrT8jrMa4iSuh6J0L1-lQZULp2rfygDknoRcohhZwgDHuf5kVfIxqw0i9oljHPqdfIV864aj_v4L4V68JGL-5fpNsLA-Tn0HK1mS5c0qMnR9OZGFuTR0gDekC96Yk_r-0aOAk1pJzPAsaTWhk"
  },
  {
    id: "6",
    name: "デイジー",
    type: "dog",
    breed: "雑種",
    age: "3 歳",
    distance: "4.2 km先",
    gender: "メス",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAzzr2vHYfs-plcCuChkMN8faqawRm9s__u9OVf0Zui2iHJvL4U0O6XzFX6ujT0W7-v1FlX5uhWrMTTs4KvjRLn8hTbERfVsZLQ_UIz9ccb1ok8YWLJJUwpd9Rjk8gpeDO-Ev7D57d_ZSbcbWfkRTGtE8I3EnB9qnNcuAsdFlmGW9QEuJwdrCIRWONrSMg1CPnTkA-cWurNxzc2xqO-aO9VrrPzfCtdCHBCsAJlABc6R88PFtYUAbx5PoX8jrkYhNXf9dICeNkTho"
  }
];
