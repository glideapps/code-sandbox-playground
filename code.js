import _ from 'lodash';
import { format, addDays } from 'date-fns';
import ms from 'ms';
import { v4 as uuidv4 } from 'uuid';
import equal from 'fast-deep-equal';

/**
 * Main run function for the Glide JS code sandbox
 * @param {Object} input - JSON object input
 * @returns {Object} JSON object output
 */
export async function run(input) {
  // Example: Process the input and return transformed data
  const id = uuidv4();
  const timestamp = new Date();
  const futureDate = addDays(timestamp, 7);

  // Use lodash to process input
  const processedData = _.mapValues(input, (value) => {
    if (typeof value === 'string') {
      return _.upperCase(value);
    }
    return value;
  });

  // Check if input has changed
  const hasChanged = !equal(input, processedData);

  return {
    id,
    timestamp: format(timestamp, 'yyyy-MM-dd HH:mm:ss'),
    futureDate: format(futureDate, 'yyyy-MM-dd'),
    oneWeek: ms('7 days'),
    originalInput: input,
    processedData,
    hasChanged
  };
}
