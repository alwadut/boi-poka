import React from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';

const LIstedBooks = () => {
    const 



  return (
    <div>
        <h3 className="text-3xl">Listed Books </h3>
      <Tabs>
        <TabList>
          <Tab>Read List </Tab>
          <Tab>Wish List </Tab>
        </TabList>

        <TabPanel>
          <h2>Books I Read</h2>
        </TabPanel>
        <TabPanel>
          <h2>My Wish List  </h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default LIstedBooks;
