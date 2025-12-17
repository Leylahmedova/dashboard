
import { memo, useCallback } from "react";
import { FixedSizeList as List, ListChildComponentProps } from "react-window";
import { Game } from "../types";
import * as React from 'react';


type Props = { 
    games: Game[];
    onDeleteGame: (id: number) => void; 
};

const GameRow = memo(({ game, style, onDelete }: { 
    game: Game; 
    style: React.CSSProperties; 
    onDelete: (id: number) => void; 
}) => {
    
    const revenue = Number(game.currentRevenue);
    const playCount = Number(game.playCount);
    const clicks = Number(game.clicks);

   
    const handleDelete = useCallback(() => {
        if (window.confirm(`Are you sure deleting "${game.name}" game?`)) {
            onDelete(game.id);
        }
    }, [game.id, game.name, onDelete]);

    return (
        <div style={style} className={`table-row ${!game.isActive ? "deactivated" : ""}`}>
            <div>{game.id}</div>
            <div>{game.name}</div>
            <div>${revenue.toFixed(2)}</div>
            <div>{game.rtp}%</div>
            <div>{playCount.toLocaleString()}</div>
            <div>{clicks.toLocaleString()}</div>
            <div>{game.isActive ? " Aktive" : " Deactiv"}</div>
           
            <div className="action-cell"> 
                <button onClick={handleDelete} className="delete-button" title="Delete game">
                    <img src="/delete.png" alt="" />
                </button>
            </div>
        </div>
    );
});

export default React.memo(function GamesTable({ games, onDeleteGame }: Props) {
    
    const Row = ({ index, style }: ListChildComponentProps) => (
        <GameRow 
            game={games[index]} 
            style={style} 
            onDelete={onDeleteGame} 
        />
    );

    return (
        <div className="games-table">
            <div className="table-header">
                <div>ID</div>
                <div>Game Name</div>
                <div>Revenue (Daily)</div>
                <div>RTP</div>
                <div>PlayCount</div>
                <div>Clicks</div>
                <div>Status</div>
                <div className="action-header">Action</div>
            </div>
         
            <List 
                height={400} 
                itemCount={games.length} 
                itemSize={50} 
                width="100%"
            >
                {Row}
            </List>
        </div>
    );
})

