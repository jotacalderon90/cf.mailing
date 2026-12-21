import log from 'cl.jotacalderon.cf.framework/lib/log.js';
const logger = log(import.meta.filename);
import mongodb from 'cl.jotacalderon.cf.framework/lib/mongodb.js';

import AppError from '../../error.js';

import constants from '../constants.js';

const mapRow = function (row) {
  row.id = row._id.toString();
  delete row._id;
  return row;
};

const validId = /^[a-f0-9]{24}$/;

const name_collection = 'mailing_seen';

export default {
  total: async function (query, options) {
    try {
      const total = await mongodb.count(name_collection, query, options);

      if (isNaN(total)) {
        throw new Error(total);
      }

      return total;
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.total + ' ' + constants.error.repositorio);
    }
  },

  collection: async function (query, options, asCursor) {
    try {
      const collection = await mongodb.find(name_collection, query, options, asCursor);

      if (asCursor) {
        return collection;
      }

      if (!Array.isArray(collection)) {
        throw new Error(collection);
      }

      return collection.map(mapRow);
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.collection + ' ' + constants.error.repositorio);
    }
  },

  tags: async function (field, query) {
    try {
      const tags = await mongodb.distinct(name_collection, field, query);

      if (!Array.isArray(tags)) {
        throw new Error(tags);
      }

      return tags;
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.tags + ' ' + constants.error.repositorio);
    }
  },

  create: async function (input) {
    try {
      if (input._id) {
        input._id = mongodb.toId(input._id);
      }

      if (!input.host) {
        throw new Error('no host :|');
      }

      const newdoc = {};

      newdoc.created = new Date();
      newdoc.host = input.host;
      newdoc.hash = input.hash;
      newdoc.headers = input.headers;
      newdoc.request = input.request;

      const created = await mongodb.insertOne(name_collection, newdoc);

      if (!created.acknowledged) {
        throw new Error(created);
      }

      return created.insertedId.toString();
    } catch (error) {
      if (error.code && error.code === 11000) {
        throw new AppError(constants.error.duplicate, 409);
      }
      logger.error(error);
      throw new Error(constants.error.rest.create + ' ' + constants.error.repositorio);
    }
  },

  read: async function (id) {
    try {
      if (!validId.test(id)) {
        throw new Error('Id inválido');
      }

      const doc = await mongodb.findOne(name_collection, id);

      if (!doc._id) {
        throw new Error(doc);
      }

      return mapRow(doc);
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.read + ' ' + constants.error.repositorio);
    }
  },

  update: async function (id, input) {
    try {
      if (!validId.test(id)) {
        throw new Error('Id inválido');
      }

      delete input._id;
      delete input._name;

      const updated = await mongodb.updateOne(name_collection, id, { $set: input });

      if (!updated.acknowledged) {
        logger.error(updated);
        throw new Error(updated);
      }

      return true;
    } catch (error) {
      if (error.code && error.code === 11000) {
        throw new AppError(constants.error.duplicate, 409);
      }
      logger.error(error);
      throw new Error(constants.error.rest.update + ' ' + constants.error.repositorio);
    }
  },

  delete: async function (id) {
    try {
      if (!validId.test(id)) {
        throw new Error('Id inválido');
      }

      const deleted = await mongodb.deleteOne(name_collection, id);

      if (!deleted.acknowledged) {
        throw new Error(deleted);
      }

      return true;
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.delete + ' ' + constants.error.repositorio);
    }
  },

  /* funciones propias de mailing_seen */
  deleteByHash: async function (input) {
    try {
      const collection = await this.collection({
        host: input.host,
        hash: input.hash,
      });

      await Promise.all(collection.map((item) => this.delete(item.id)));

      return true;
    } catch (error) {
      logger.error(error);
      throw new Error(constants.error.rest.delete + ' ' + constants.error.repositorio);
    }
  },
};
