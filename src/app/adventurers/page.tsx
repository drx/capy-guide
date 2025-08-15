"use client";
import { Fragment, useState } from "react";

export default function Adventurers() {
  return (
    <div className="h-full text-bold">
      <div className="flex flex-col items-center justify-center h-full gap-16">
        <p className="text-4xl font-bold">Adventurers</p>
        <div>
          <DustGuide />
        </div>
      </div>
    </div>
  );
}

function DustGuide() {
  const [deselected, setDeselected] = useState<string[]>([]);
  const [active, setActive] = useState<string>("dg");

  function toggleAdventurer(adventurer: string) {
    setDeselected((prev) => {
      if (prev.includes(adventurer)) {
        return prev.filter((a) => a !== adventurer);
      } else {
        return [...prev, adventurer];
      }
    });
  }

  let options: any[] = [{}];

  function allLevels(acc: any[], adventurer: string) {
    const newOptions: any[] = [];
    for (const level of [0, 30, 60, 90]) {
      for (const option of options) {
        newOptions.push({ ...option, [adventurer]: level, [active]: 100 });
      }
    }
    return newOptions;
  }

  for (const adventurer of Object.keys(adventurers)) {
    if (!deselected.includes(adventurer) && adventurer !== active) {
      options = allLevels(options, adventurer);
    }
  }

  const availableOptions: any[] = [];

  for (const option of options) {
    let totalCost = 0;
    let totalHp = 0;
    let totalAtk = 0;
    for (const [adventurer, levels] of Object.entries(adventurers)) {
      for (const [level, details] of Object.entries(levels)) {
        if (option[adventurer] >= level) {
          if (details.dust) {
            totalCost += details.dust;
          }
          totalHp += "hp" in details ? details.hp : 0;
          totalAtk += "atk" in details ? details.atk : 0;
        }
      }
    }

    availableOptions.push({
      option,
      totalCost,
      totalHp,
      totalAtk,
    });
  }

  availableOptions.sort((a, b) => {
    if (a.totalCost !== b.totalCost) {
      return a.totalCost - b.totalCost;
    }
    if (a.totalAtk !== b.totalAtk) {
      return b.totalAtk - a.totalAtk;
    }
    if (a.totalHp !== b.totalHp) {
      return b.totalHp - a.totalHp;
    }
    return 0;
  });

  const selectedOptions = [];
  let lastOption = null;
  for (const option of availableOptions) {
    if (!lastOption) {
      selectedOptions.push(option);
      lastOption = option;
    } else if (
      option.totalAtk > lastOption.totalAtk ||
      (option.totalAtk === lastOption.totalAtk &&
        option.totalHp > lastOption.totalHp)
    ) {
      selectedOptions.push(option);
      lastOption = option;
    }
  }

  function HeaderRow() {
    return (
      <tr className="[&_th]:pt-4">
        <th className="w-[80px] hidden md:table-cell" />
        {Object.keys(adventurers).map((adventurer) => (
          <th key={adventurer} className="px-1">
            <div
              className={`cursor-pointer hover:scale-110 transition-all hov_er:shadow-lg ${
                deselected.includes(adventurer) ? "opacity-50" : "opacity-100"
              }`}
              onClick={() => toggleAdventurer(adventurer)}
            >
              <AdventurerIcon adventurer={adventurer as Adventurer} noFrame />
            </div>
          </th>
        ))}
        <th>
          <Sprite sprite={icons.dust} height={24} />
        </th>
        <th>ATK</th>
        <th>HP</th>
      </tr>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="md:ml-20 text-2xl font-bold">Level Up Guide</div>
      <div className="md:ml-20 max-w-xl">
        <p>1. Pick the adventurers you own and your active one.</p>
        <p>
          2. Level up your adventurers as below to maximize the passive bonuses.
        </p>
      </div>
      <div className="text-sm flex flex-wrap gap-2 md:ml-20 mt-4">
        {Object.keys(adventurers).map((adventurer) => (
          <div
            className={`group hover:scale-110 transition-all hov_er:shadow-lg ${
              deselected.includes(adventurer) ? "opacity-50" : "opacity-100"
            }`}
            key={adventurer}
          >
            <div
              className="cursor-pointer"
              onClick={() => toggleAdventurer(adventurer)}
            >
              <AdventurerIcon adventurer={adventurer as Adventurer} />
            </div>
            <div
              className={`text-xs font-bold group-hover:visible text-center ${
                active === adventurer ? "text-[#d9e994]" : "invisible"
              }`}
              onClick={() => {
                setActive(adventurer);
                setDeselected((prev) => prev.filter((a) => a !== adventurer));
              }}
            >
              {active === adventurer ? (
                "Active"
              ) : (
                <div className="cursor-pointer">Set active</div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto max-w-screen">
        <table>
          <tbody>
            {selectedOptions.map((option, index) => (
              <Fragment key={index}>
                {index % 20 === 0 ? <HeaderRow key={index} /> : null}
                {index % 5 === 0 ? <tr className="h-2" /> : null}
                <tr key={option.option} className={`hover:bg-[#67192d80]`}>
                  {index % 5 === 0 ? (
                    <td className="font-bold px-4 rounded-l-md hidden md:table-cell">
                      Level
                    </td>
                  ) : (
                    <td className="rounded-l-md pl-4 hidden md:table-cell" />
                  )}
                  {Object.keys(adventurers).map((adventurer) => (
                    <td
                      key={adventurer}
                      className="text-right px-2 tabular-nums"
                    >
                      {option.option[adventurer]}
                    </td>
                  ))}
                  <td className="text-center px-2 tabular-nums">
                    {option.totalCost.toLocaleString()}
                  </td>
                  <td className="text-right px-2 tabular-nums">
                    {option.totalAtk.toLocaleString()}
                  </td>
                  <td className="text-right px-2 pr-4 tabular-nums last:rounded-r-md">
                    {option.totalHp.toLocaleString()}
                  </td>
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdventurerIcon({
  adventurer,
  noFrame,
}: {
  adventurer: Adventurer;
  noFrame?: boolean;
}) {
  let rarity: keyof typeof frames;
  switch (adventurer) {
    case "gagarin":
    case "leo":
    case "dg":
    case "wukong":
    case "raphael":
    case "heihou":
      rarity = "mythic";
      break;
    case "bear":
      rarity = "legendary";
      break;
    case "panda":
      rarity = "epic";
      break;
    case "piggy":
      rarity = "rare";
      break;
    case "capy":
    default:
      rarity = "common";
      break;
  }
  return (
    <div className="relative w-[54px] h-16">
      {!noFrame ? (
        <div className="absolute inset-0 z-0">
          <Sprite sprite={frames[rarity]} height={64} />
        </div>
      ) : null}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <Sprite sprite={icons[adventurer]} height={52} />
      </div>
    </div>
  );
}

type Adventurer = keyof typeof icons;

const frames = {
  common: {
    src: "/sprites/hero-frames.png",
    x: 484,
    y: 0,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  great: {
    src: "/sprites/hero-frames.png",
    x: 484,
    y: 282,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  rare: {
    src: "/sprites/hero-frames.png",
    x: 0,
    y: 0,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  epic: {
    src: "/sprites/hero-frames.png",
    x: 242,
    y: 564,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  legendary: {
    src: "/sprites/hero-frames.png",
    x: 242,
    y: 282,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  mythic: {
    src: "/sprites/hero-frames.png",
    x: 0,
    y: 564,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  immortal: {
    src: "/sprites/hero-frames.png",
    x: 726,
    y: 0,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
  arcana: {
    src: "/sprites/hero-frames.png",
    x: 242,
    y: 0,
    width: 237,
    height: 277,
    sheetWidth: 2048,
    sheetHeight: 2048,
  },
};

const icons = {
  gagarin: {
    src: "/sprites/adventurers.png",
    x: 251,
    y: 0,
    width: 230,
    height: 239,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  leo: {
    src: "/sprites/adventurers.png",
    x: 486,
    y: 230,
    width: 189,
    height: 228,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  raphael: {
    src: "/sprites/adventurers.png",
    x: 706,
    y: 226,
    width: 204,
    height: 210,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  heihou: {
    src: "/sprites/adventurers.png",
    x: 486,
    y: 0,
    width: 215,
    height: 225,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  dg: {
    src: "/sprites/adventurers.png",
    x: 0,
    y: 237,
    width: 215,
    height: 242,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  wukong: {
    src: "/sprites/adventurers.png",
    x: 220,
    y: 244,
    width: 221,
    height: 228,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  panda: {
    src: "/sprites/adventurers.png",
    x: 0,
    y: 0,
    width: 246,
    height: 232,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  bear: {
    src: "/sprites/adventurers.png",
    x: 706,
    y: 0,
    width: 206,
    height: 221,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  piggy: {
    src: "/sprites/adventurers.png",
    x: 0,
    y: 484,
    width: 199,
    height: 198,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  capy: {
    src: "/sprites/adventurers.png",
    x: 204,
    y: 484,
    width: 188,
    height: 184,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
  dust: {
    src: "/sprites/adventurers.png",
    x: 389,
    y: 845,
    width: 124,
    height: 106,
    sheetWidth: 1024,
    sheetHeight: 1024,
  },
};

function Sprite({
  sprite,
  height,
}: {
  sprite: {
    src: string;
    x: number;
    y: number;
    width: number;
    height: number;
    sheetWidth: number;
    sheetHeight: number;
  };
  height: number;
}) {
  const scale = height / sprite.height;

  const divHeight = height;
  const divWidth = scale * sprite.width;

  const xSize = scale * sprite.sheetWidth;
  const ySize = scale * sprite.sheetHeight;

  const x = scale * sprite.x;
  const y = scale * (sprite.sheetHeight - sprite.y - sprite.height);

  return (
    <div
      style={{
        backgroundImage: `url(${sprite.src})`,
        backgroundSize: `${xSize}px ${ySize}px`,
        display: "inline-block",
        height: divHeight,
        width: divWidth,
        backgroundPosition: `-${x}px -${y}px`,
      }}
    />
  );
}

const adventurers = {
  piggy: {
    30: { dust: 1250, atk: 5 },
    60: { dust: 5120, hp: 5 },
    90: { dust: 10620, hp: 5 },
    100: { dust: 5060 },
  },
  panda: {
    30: { dust: 1875, atk: 10 },
    60: { dust: 7680, hp: 10 },
    90: { dust: 15930, atk: 10 },
    100: { dust: 7590 },
  },
  bear: {
    30: { dust: 2500, atk: 10 },
    60: { dust: 10240, hp: 10 },
    90: { dust: 21240, hp: 10 },
    100: { dust: 10120 },
  },
  dg: {
    30: { dust: 3125, atk: 15 },
    60: { dust: 12800, hp: 15 },
    90: { dust: 26550, atk: 15 },
    100: { dust: 12650 },
  },
  wukong: {
    30: { dust: 3125, hp: 15 },
    60: { dust: 12800, atk: 15 },
    90: { dust: 26550, hp: 15 },
    100: { dust: 12650 },
  },
  gagarin: {
    30: { dust: 3125, atk: 15 },
    60: { dust: 12800, hp: 15 },
    90: { dust: 26550, atk: 15 },
    100: { dust: 12650 },
  },
  raphael: {
    30: { dust: 3125, hp: 15 },
    60: { dust: 12800, atk: 15 },
    90: { dust: 26550, hp: 15 },
    100: { dust: 12650 },
  },
  leo: {
    30: { dust: 3125, atk: 15 },
    60: { dust: 12800, hp: 15 },
    90: { dust: 26550, atk: 15 },
    100: { dust: 12650 },
  },
};
