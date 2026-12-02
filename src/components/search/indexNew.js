const loaders = {
    germany: {
        nrw: {
            attractions: () => import('../../datas/germany/nrw-attractions.js').then(m => m.default),
        },
    }
}

const searchIndexNew = {
  germany: {
    nrw: {
      attractions: { type: "attraction", loaders: loaders.germany.nrw.attractions  },
    }
  }
};

export default searchIndexNew