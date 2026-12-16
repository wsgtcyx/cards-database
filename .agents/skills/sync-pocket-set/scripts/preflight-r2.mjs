#!/usr/bin/env node
import { cli } from './r2.mjs'

await cli('preflight', process.argv.slice(2))
