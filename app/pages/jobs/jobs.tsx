import React from 'react'
import Profile from './profile';

function JobsView() {
    return (
        <main className="md:grid md:grid-cols-12 md:p-12 p-6 gap-8 flex flex-col">
            <div className="block md:hidden">Search Section</div>
            <aside className="md:col-span-3">
                <Profile />
            </aside>
            <div className="md:col-span-9 bg-blue-900">Listing Section</div>
        </main>
    );
}

export { JobsView };